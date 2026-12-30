; ============================================================
; CSE360 - Computer Architecture | East West University
; Project : Binary Search on 20 integers (8086 Assembly)
;           - sorts first with Bubble Sort if input is unsorted
;           - not-found handler + comparison counter
; Target  : emu8086 (16-bit, DOS INT 21h services)
;
; Numbers are SIGNED 16-bit integers: -32768 .. 32767
; One "comparison" = one CMP of the search key with the
; MIDDLE element of the current range (counted exactly once
; per loop round of the binary search).
; ============================================================

.MODEL SMALL
.STACK 100h

.DATA
; ---------- arrays (20 words = 40 bytes each) ----------
numbers       DW 20 DUP(0)      ; working array (sorted in place)
orig_numbers  DW 20 DUP(0)      ; copy of the array exactly as typed

; ---------- variables ----------
search_key    DW 0              ; value the user wants to find
found_pos     DW 0              ; 1-based position if found
cmp_count     DW 0              ; number of key-vs-middle comparisons
tmp_digit     DW 0              ; helper used while reading a number
sorted_flag   DB 1              ; 1 = input was already sorted, 0 = not
found_flag    DB 0              ; 1 = key found, 0 = not found

; ---------- messages ('$' ends a string for INT 21h / AH=09h) ----------
msg_title   DB 'CSE360 Mini Project - Binary Search in 8086 Assembly',13,10,'$'
msg_intro   DB 'Enter 20 whole numbers (-32768 to 32767). Press Enter after each.',13,10,'$'
msg_enter   DB 'Enter number $'
msg_colon   DB ': $'
msg_invalid DB 'Invalid input! Use only digits (optional leading -), range -32768..32767. Try again: $'
msg_orig    DB 'Original array: $'
msg_sorted  DB 'Input array is already sorted. No sorting needed.',13,10,'$'
msg_unsort  DB 'Input array is NOT sorted. Applying Bubble Sort...',13,10,'$'
msg_after   DB 'Sorted array  : $'
msg_ask     DB 'Enter the value to search for: $'
msg_found   DB 'RESULT: Value FOUND at position (1-based): $'
msg_nfound  DB 'RESULT: Value NOT FOUND in the array.',13,10,'$'
msg_cmps    DB 'Comparisons (key vs middle element): $'
msg_nl      DB 13,10,'$'

.CODE
; ============================================================
; MAIN - controls the whole program flow
; ============================================================
MAIN PROC
    MOV AX, @DATA           ; load the address of the data segment...
    MOV DS, AX              ; ...into DS so we can use our variables

    LEA DX, msg_title
    CALL PRINT_STR
    LEA DX, msg_intro
    CALL PRINT_STR

    CALL INPUT_ARRAY        ; 1. read 20 numbers into 'numbers'
    CALL COPY_ORIGINAL      ; 2. keep a copy of the typed order
    CALL CHECK_SORTED       ; 3. sets sorted_flag (1 or 0)

    LEA DX, msg_nl
    CALL PRINT_STR
    LEA DX, msg_orig
    CALL PRINT_STR
    LEA BX, orig_numbers    ; BX = which array to print
    CALL PRINT_ARRAY

    CMP sorted_flag, 1
    JE  main_already_sorted

    LEA DX, msg_unsort      ; not sorted -> bubble sort
    CALL PRINT_STR
    CALL BUBBLE_SORT
    JMP main_show_sorted

main_already_sorted:
    LEA DX, msg_sorted
    CALL PRINT_STR

main_show_sorted:
    LEA DX, msg_after
    CALL PRINT_STR
    LEA BX, numbers
    CALL PRINT_ARRAY

    LEA DX, msg_nl
    CALL PRINT_STR
    LEA DX, msg_ask
    CALL PRINT_STR
    CALL READ_NUM           ; AX = value typed by the user
    MOV search_key, AX

    CALL BINARY_SEARCH      ; fills found_flag, found_pos, cmp_count
    CALL SHOW_RESULT

    MOV AX, 4C00h           ; DOS function 4Ch = terminate program
    INT 21h
MAIN ENDP

; ============================================================
; INPUT_ARRAY - reads 20 numbers into 'numbers'
; ============================================================
INPUT_ARRAY PROC
    MOV SI, 0               ; SI = byte offset in array (each number = 2 bytes)
    MOV CX, 20              ; CX = how many numbers remain
    MOV BX, 1               ; BX = number being asked (1..20) for the prompt
ia_loop:
    LEA DX, msg_enter
    CALL PRINT_STR
    MOV AX, BX
    CALL PRINT_NUM          ; prints "1", "2", ... "20"
    LEA DX, msg_colon
    CALL PRINT_STR
    CALL READ_NUM           ; AX = validated number
    MOV numbers[SI], AX     ; store it
    ADD SI, 2               ; next word
    INC BX
    LOOP ia_loop            ; CX = CX - 1, repeat while CX <> 0
    RET
INPUT_ARRAY ENDP

; ============================================================
; READ_NUM - reads one signed number from the keyboard
;   Output : AX = the number
;   Rejects letters, symbols, empty input and out-of-range
;   values, then asks again. Other registers are preserved.
;   BX = value so far, CX = digits typed, SI = 1 if '-' typed
; ============================================================
READ_NUM PROC
    PUSH BX
    PUSH CX
    PUSH DX
    PUSH SI
    PUSH DI
rn_restart:
    MOV BX, 0               ; value so far = 0
    MOV CX, 0               ; no digits yet
    MOV SI, 0               ; no minus sign yet
rn_next_char:
    MOV AH, 01h             ; read one character (echoed), result in AL
    INT 21h
    CMP AL, 13              ; Enter key?
    JNE rn_not_enter
    CALL PRINT_NL
    CMP CX, 0               ; Enter with no digits typed -> invalid
    JE  rn_err_nodigit
    MOV AX, BX              ; result = value so far
    CMP SI, 1
    JNE rn_exit
    NEG AX                  ; apply the minus sign
rn_exit:
    POP DI
    POP SI
    POP DX
    POP CX
    POP BX
    RET

rn_not_enter:
    CMP AL, '-'
    JNE rn_digit
    CMP CX, 0               ; '-' is allowed only before the first digit
    JNE rn_err_flush
    CMP SI, 0               ; and only once
    JNE rn_err_flush
    MOV SI, 1
    JMP rn_next_char

rn_digit:
    CMP AL, '0'
    JB  rn_err_flush        ; below '0' -> not a digit
    CMP AL, '9'
    JA  rn_err_flush        ; above '9' -> not a digit
    SUB AL, '0'             ; ASCII -> numeric digit value 0..9
    MOV AH, 0
    MOV tmp_digit, AX
    MOV AX, BX
    MOV DI, 10
    MUL DI                  ; DX:AX = value * 10
    CMP DX, 0
    JNE rn_err_flush        ; result does not fit in 16 bits
    ADD AX, tmp_digit       ; + new digit
    JC  rn_err_flush        ; carry = overflow
    CMP AX, 32768
    JA  rn_err_flush        ; bigger than 32768 is never valid
    JB  rn_ok
    CMP SI, 1               ; exactly 32768 is valid only as -32768
    JNE rn_err_flush
rn_ok:
    MOV BX, AX
    INC CX
    JMP rn_next_char

rn_err_flush:               ; bad character: throw away the rest of the line
    MOV AH, 01h
    INT 21h
    CMP AL, 13
    JNE rn_err_flush
    CALL PRINT_NL
rn_err_nodigit:
    LEA DX, msg_invalid
    CALL PRINT_STR
    JMP rn_restart
READ_NUM ENDP

; ============================================================
; COPY_ORIGINAL - numbers -> orig_numbers (20 words)
; ============================================================
COPY_ORIGINAL PROC
    MOV SI, 0
    MOV CX, 20
co_loop:
    MOV AX, numbers[SI]
    MOV orig_numbers[SI], AX
    ADD SI, 2
    LOOP co_loop
    RET
COPY_ORIGINAL ENDP

; ============================================================
; CHECK_SORTED - sorted_flag = 1 if numbers[i] <= numbers[i+1]
;                for every i = 0..18, otherwise 0
; ============================================================
CHECK_SORTED PROC
    MOV sorted_flag, 1      ; assume sorted until proven otherwise
    MOV SI, 0
    MOV CX, 19              ; 19 neighbouring pairs
cs_loop:
    MOV AX, numbers[SI]
    CMP AX, numbers[SI+2]   ; compare element i with element i+1
    JLE cs_pair_ok          ; signed "less or equal" -> pair is fine
    MOV sorted_flag, 0      ; found a pair out of order
    JMP cs_done
cs_pair_ok:
    ADD SI, 2
    LOOP cs_loop
cs_done:
    RET
CHECK_SORTED ENDP

; ============================================================
; BUBBLE_SORT - ascending, in place on 'numbers'
;   Outer loop: 19 passes (CX = 19 down to 1)
;   Inner loop: CX comparisons of neighbours per pass
; ============================================================
BUBBLE_SORT PROC
    MOV CX, 19              ; number of passes
bsort_outer:
    PUSH CX                 ; save pass counter (inner loop reuses CX)
    MOV SI, 0
bsort_inner:
    MOV AX, numbers[SI]
    CMP AX, numbers[SI+2]
    JLE bsort_no_swap       ; already in order
    XCHG AX, numbers[SI+2]  ; AX <-> right neighbour (AX now = smaller)
    MOV numbers[SI], AX     ; smaller value goes to the left slot
bsort_no_swap:
    ADD SI, 2
    LOOP bsort_inner
    POP CX                  ; restore pass counter
    LOOP bsort_outer
    RET
BUBBLE_SORT ENDP

; ============================================================
; BINARY_SEARCH - on the sorted array 'numbers'
;   BX = low index, DI = high index, DX = middle index,
;   CX = comparison counter, SI = byte offset of middle
;   Output: found_flag, found_pos (1-based), cmp_count
; ============================================================
BINARY_SEARCH PROC
    MOV BX, 0               ; low  = 0
    MOV DI, 19              ; high = 19
    MOV CX, 0               ; comparisons = 0
bin_loop:
    CMP BX, DI
    JG  bin_not_found       ; low > high (signed) -> range is empty
    MOV DX, BX
    ADD DX, DI
    SHR DX, 1               ; mid = (low + high) / 2
    MOV SI, DX
    SHL SI, 1               ; byte offset = mid * 2
    INC CX                  ; one key-vs-middle comparison
    MOV AX, search_key
    CMP AX, numbers[SI]     ; key  vs  numbers[mid]
    JE  bin_found
    JL  bin_go_left         ; key smaller -> search left half
    MOV BX, DX              ; key larger  -> low = mid + 1
    INC BX
    JMP bin_loop
bin_go_left:
    MOV DI, DX              ; high = mid - 1
    DEC DI
    JMP bin_loop
bin_found:
    MOV AX, DX
    INC AX                  ; 0-based index -> 1-based position
    MOV found_pos, AX
    MOV found_flag, 1
    JMP bin_done
bin_not_found:
    MOV found_flag, 0
bin_done:
    MOV cmp_count, CX
    RET
BINARY_SEARCH ENDP

; ============================================================
; SHOW_RESULT - prints found / not found and the comparison count
; ============================================================
SHOW_RESULT PROC
    LEA DX, msg_nl
    CALL PRINT_STR
    CMP found_flag, 1
    JNE sr_not_found
    LEA DX, msg_found
    CALL PRINT_STR
    MOV AX, found_pos
    CALL PRINT_NUM
    LEA DX, msg_nl
    CALL PRINT_STR
    JMP sr_count
sr_not_found:
    LEA DX, msg_nfound
    CALL PRINT_STR
sr_count:
    LEA DX, msg_cmps
    CALL PRINT_STR
    MOV AX, cmp_count
    CALL PRINT_NUM
    LEA DX, msg_nl
    CALL PRINT_STR
    RET
SHOW_RESULT ENDP

; ============================================================
; PRINT_ARRAY - prints 20 numbers separated by spaces
;   Input: BX = address of the array to print
; ============================================================
PRINT_ARRAY PROC
    PUSH AX
    PUSH CX
    PUSH DX
    PUSH SI
    MOV SI, 0
    MOV CX, 20
pa_loop:
    MOV AX, [BX+SI]         ; element at (array start + offset)
    CALL PRINT_NUM
    MOV DL, ' '
    MOV AH, 02h             ; print one character
    INT 21h
    ADD SI, 2
    LOOP pa_loop
    CALL PRINT_NL
    POP SI
    POP DX
    POP CX
    POP AX
    RET
PRINT_ARRAY ENDP

; ============================================================
; PRINT_NUM - prints AX as a signed decimal number
;   Method: repeatedly divide by 10; remainders are the digits
;   in reverse order, so push them and pop them back.
; ============================================================
PRINT_NUM PROC
    PUSH AX
    PUSH BX
    PUSH CX
    PUSH DX
    TEST AX, AX             ; sets the sign flag from AX
    JNS pn_positive
    PUSH AX
    MOV DL, '-'
    MOV AH, 02h
    INT 21h
    POP AX
    NEG AX                  ; make it positive (-32768 becomes 8000h = 32768 unsigned)
pn_positive:
    MOV CX, 0               ; digit counter
    MOV BX, 10
pn_divide:
    MOV DX, 0               ; DX:AX / BX  -> AX = quotient, DX = remainder
    DIV BX
    PUSH DX                 ; remainder = last digit
    INC CX
    CMP AX, 0
    JNE pn_divide
pn_print:
    POP DX
    ADD DL, '0'             ; number -> ASCII character
    MOV AH, 02h
    INT 21h
    LOOP pn_print
    POP DX
    POP CX
    POP BX
    POP AX
    RET
PRINT_NUM ENDP

; ============================================================
; PRINT_STR - prints the '$'-terminated string at DS:DX
; ============================================================
PRINT_STR PROC
    PUSH AX
    MOV AH, 09h
    INT 21h
    POP AX
    RET
PRINT_STR ENDP

; ============================================================
; PRINT_NL - prints carriage return + line feed (new line)
; ============================================================
PRINT_NL PROC
    PUSH AX
    PUSH DX
    LEA DX, msg_nl
    MOV AH, 09h
    INT 21h
    POP DX
    POP AX
    RET
PRINT_NL ENDP

END MAIN