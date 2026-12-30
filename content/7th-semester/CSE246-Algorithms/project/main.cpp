// ============================================================================
// Smart Campus Indoor Navigation System  -  main.cpp  (single file)
//
// Beginner-friendly version:
//   - no classes (only structs, global variables and plain functions)
//   - every if / else / for / while uses braces { } on their own lines
//
// What the program does:
//   1. Loads the campus graph (rooms, stairs, canteen, playground and the
//      walkable connections between them) from data/sample/*.txt.
//      If the data folder is not found, a built-in HYPOTHETICAL sample is used.
//   2. Finds the shortest route using Dijkstra  (adjacency list)
//   3. Finds the shortest route using Floyd-Warshall (adjacency matrix)
// ============================================================================
#include <iostream>
#include <fstream>
#include <vector>
#include <string>
#include <map>
#include <queue>
#include <algorithm>
#include <limits>
#include <cctype>

using namespace std;

// ----------------------------------------------------------------------------
// PART 1: Constants and structures
// ----------------------------------------------------------------------------

// "Infinity" for distances. It is big, but small enough that INF + INF
// still fits inside an int (no overflow).
const int INF = 1000000000;

// The kind of each location.
enum LocationType
{
    ROOM,       // a normal registered room, e.g. 104
    STAIR,      // a staircase landing, e.g. 115, 215, 315, STAIR-B1
    JUNCTION,   // a corridor point where a room does not exist, e.g. J0-08
    FACILITY    // CANTEEN or PLAYGROUND
};

// One place in the building (one vertex of the graph).
struct Location
{
    int id;               // internal vertex number (0, 1, 2, ...). Users never type this.
    string name;          // label the user types: "104", "CANTEEN", "J0-08"
    int floor;            // 2 = Second, 1 = First, 0 = Ground, -1 = Basement 1, -2 = Basement 2
    int roomNumber;       // 101..330 for rooms and numbered stairs, otherwise -1
    LocationType type;
};

// One walkable connection going TO another location.
struct Edge
{
    int destination;      // the vertex at the other end
    int cost;             // movement cost (always 1 or more)
};

// The answer of a shortest-path search.
struct PathResult
{
    bool reachable;       // false if no route exists
    int distance;         // total movement cost
    vector<int> route;    // vertex numbers from start to destination
};

// ----------------------------------------------------------------------------
// PART 2: Global data (the graph lives here, shared by all functions)
// ----------------------------------------------------------------------------

vector<Location> locations;          // locations[i] is the place with id i
vector<vector<Edge>> adj;            // adjacency list: adj[i] = all edges leaving place i
map<string, int> labelToId;          // upper-case label  ->  vertex number
int edgeCount = 0;                   // number of walkable links (each counted once)

vector<vector<int>> fwDist;          // Floyd-Warshall: fwDist[i][j] = shortest cost from i to j
vector<vector<int>> fwNext;          // Floyd-Warshall: fwNext[i][j] = first step when going i -> j

// ----------------------------------------------------------------------------
// PART 3: Small helper functions for text
// ----------------------------------------------------------------------------

// Removes spaces, tabs and the '\r' character from both ends of a text.
string trim(string text)
{
    int start = 0;
    int end = (int)text.size();

    while (start < end && isspace((unsigned char)text[start]))
    {
        start++;
    }
    while (end > start && isspace((unsigned char)text[end - 1]))
    {
        end--;
    }
    return text.substr(start, end - start);
}

// Changes every letter to capital letters, so "canteen" and "CANTEEN" are equal.
string toUpper(string text)
{
    for (int i = 0; i < (int)text.size(); i++)
    {
        text[i] = (char)toupper((unsigned char)text[i]);
    }
    return text;
}

// Cuts a line at every '|' character. Example: "0|ROOM|0|101" -> 4 pieces.
vector<string> splitLine(string line)
{
    vector<string> pieces;
    string current = "";

    for (int i = 0; i < (int)line.size(); i++)
    {
        if (line[i] == '|')
        {
            pieces.push_back(trim(current));
            current = "";
        }
        else
        {
            current = current + line[i];
        }
    }
    pieces.push_back(trim(current));
    return pieces;
}

// Converts a text such as "42" into the number 42.
// Returns false if the text is not a whole number. The "&" means the function
// can change the variable 'value' that the caller gave us.
bool parseInt(string text, int& value)
{
    int length = (int)text.size();
    int start = 0;
    bool negative = false;

    if (length == 0)
    {
        return false;
    }
    if (text[0] == '-')
    {
        negative = true;
        start = 1;
    }
    if (start >= length)
    {
        return false;
    }

    long long result = 0;
    for (int i = start; i < length; i++)
    {
        if (!isdigit((unsigned char)text[i]))
        {
            return false;
        }
        result = result * 10 + (text[i] - '0');
        if (result > INF)
        {
            return false;
        }
    }

    if (negative)
    {
        value = (int)(-result);
    }
    else
    {
        value = (int)result;
    }
    return true;
}

// Converts the words ROOM / STAIR / JUNCTION / FACILITY into a LocationType.
bool parseType(string text, LocationType& type)
{
    text = toUpper(text);

    if (text == "ROOM")
    {
        type = ROOM;
        return true;
    }
    if (text == "STAIR")
    {
        type = STAIR;
        return true;
    }
    if (text == "JUNCTION")
    {
        type = JUNCTION;
        return true;
    }
    if (text == "FACILITY")
    {
        type = FACILITY;
        return true;
    }
    return false;
}

// Gives the name of a floor number.
string floorName(int floor)
{
    if (floor == 2)
    {
        return "Second Floor";
    }
    if (floor == 1)
    {
        return "First Floor";
    }
    if (floor == 0)
    {
        return "Ground Floor";
    }
    if (floor == -1)
    {
        return "Basement 1";
    }
    if (floor == -2)
    {
        return "Basement 2";
    }
    return "Unknown Floor";
}

// A room number is supported only in 101-130, 201-230 or 301-330.
bool isSupportedRoomNumber(int number)
{
    if (number >= 101 && number <= 130)
    {
        return true;
    }
    if (number >= 201 && number <= 230)
    {
        return true;
    }
    if (number >= 301 && number <= 330)
    {
        return true;
    }
    return false;
}

// Finds a place by what the user typed. Returns its id, or -1 if it does not exist.
int findByLabel(string text)
{
    string key = toUpper(trim(text));

    if (labelToId.count(key) == 0)
    {
        return -1;
    }
    return labelToId[key];
}

// Text used when showing a route, e.g. "115 (Staircase - Ground Floor)".
string describeLocation(int id)
{
    Location place = locations[id];

    if (place.type == STAIR)
    {
        return place.name + " (Staircase - " + floorName(place.floor) + ")";
    }
    if (place.type == JUNCTION)
    {
        return place.name + " (Corridor junction - " + floorName(place.floor) + ")";
    }
    if (place.type == FACILITY)
    {
        return place.name + " (" + floorName(place.floor) + ")";
    }
    return place.name;
}

// ----------------------------------------------------------------------------
// PART 4: Building the graph (adding places and connections, with checks)
// ----------------------------------------------------------------------------

// Prints an error message and returns false, so we can write: return reportError(...);
bool reportError(string where, string message)
{
    cout << "ERROR (" << where << "): " << message << "\n";
    return false;
}

// Adds ONE location after checking it. Returns true if it was added.
bool addLocation(int id, string typeText, int floor, string label, string where)
{
    LocationType type = ROOM;

    if (id != (int)locations.size())
    {
        return reportError(where, "ids must be 0,1,2,... in order (expected " + to_string(locations.size()) + ")");
    }
    if (!parseType(typeText, type))
    {
        return reportError(where, "unknown type '" + typeText + "' (use ROOM, STAIR, JUNCTION or FACILITY)");
    }
    if (floor < -2 || floor > 2)
    {
        return reportError(where, "floor must be a number from -2 to 2");
    }
    if (label.empty())
    {
        return reportError(where, "label is empty");
    }
    if (labelToId.count(toUpper(label)) > 0)
    {
        return reportError(where, "duplicate label '" + label + "'");
    }

    int roomNumber = -1;
    int number = 0;
    bool labelIsNumber = parseInt(label, number);

    if (type == ROOM || (type == STAIR && labelIsNumber))
    {
        // Rooms (and numbered stairs like 115) must have a valid number on the right floor.
        if (!labelIsNumber || !isSupportedRoomNumber(number))
        {
            return reportError(where, "room number '" + label + "' is outside 101-130, 201-230, 301-330");
        }
        if (number / 100 - 1 != floor)
        {
            return reportError(where, "room " + label + " does not belong on floor " + to_string(floor));
        }
        roomNumber = number;
    }
    else
    {
        if (type == FACILITY && floor >= 0)
        {
            return reportError(where, "facilities must be in a basement (floor -1 or -2)");
        }
        if (type == JUNCTION && floor < 0)
        {
            return reportError(where, "junctions must be on floors 0 to 2");
        }
    }

    Location place;
    place.id = id;
    place.name = label;
    place.floor = floor;
    place.roomNumber = roomNumber;
    place.type = type;

    locations.push_back(place);
    adj.push_back(vector<Edge>());      // an empty list of connections for this new place
    labelToId[toUpper(label)] = id;
    return true;
}

// Adds ONE walkable connection (both directions) after checking it.
bool addEdge(int from, int to, int cost, string where)
{
    int n = (int)locations.size();

    if (from < 0 || from >= n || to < 0 || to >= n)
    {
        return reportError(where, "unknown vertex id (valid ids are 0 to " + to_string(n - 1) + ")");
    }
    if (from == to)
    {
        return reportError(where, "an edge cannot connect a location to itself");
    }
    if (cost < 1)
    {
        return reportError(where, "cost must be at least 1 (negative or zero costs are not allowed)");
    }

    // Duplicate check: is 'to' already in the list of 'from'?
    for (int i = 0; i < (int)adj[from].size(); i++)
    {
        if (adj[from][i].destination == to)
        {
            return reportError(where, "duplicate edge");
        }
    }

    // Different floors may only be joined by staircases on neighbouring levels.
    if (locations[from].floor != locations[to].floor)
    {
        bool bothStairs = (locations[from].type == STAIR && locations[to].type == STAIR);
        int floorGap = locations[from].floor - locations[to].floor;
        if (floorGap < 0)
        {
            floorGap = -floorGap;
        }
        if (!bothStairs || floorGap != 1)
        {
            return reportError(where, "different floors can only be joined by staircase landings on neighbouring levels");
        }
    }

    Edge forward;
    forward.destination = to;
    forward.cost = cost;
    adj[from].push_back(forward);

    Edge backward;
    backward.destination = from;
    backward.cost = cost;
    adj[to].push_back(backward);

    edgeCount++;
    return true;
}

// Empties the graph before a new load.
void clearGraph()
{
    locations.clear();
    adj.clear();
    labelToId.clear();
    edgeCount = 0;
}

// Reads locations.txt. Each line:  id|type|floor|label
bool loadLocationsFile(string path)
{
    ifstream file(path.c_str());
    if (!file)
    {
        cout << "ERROR: cannot open '" << path << "'. Check the folder name and that the file exists.\n";
        return false;
    }

    string line;
    int lineNumber = 0;
    int errors = 0;

    while (getline(file, line))
    {
        lineNumber++;
        line = trim(line);
        if (line.empty() || line[0] == '#')
        {
            continue;       // skip empty lines and comments
        }

        string where = path + ", line " + to_string(lineNumber);
        vector<string> pieces = splitLine(line);
        int id = 0;
        int floor = 0;

        if (pieces.size() != 4)
        {
            reportError(where, "expected 4 fields: id|type|floor|label");
            errors++;
        }
        else if (!parseInt(pieces[0], id))
        {
            reportError(where, "id is not a number");
            errors++;
        }
        else if (!parseInt(pieces[2], floor))
        {
            reportError(where, "floor is not a number");
            errors++;
        }
        else if (!addLocation(id, pieces[1], floor, pieces[3], where))
        {
            errors++;
        }
    }

    if (errors > 0)
    {
        cout << errors << " error(s) in " << path << ". Fix them and try again.\n";
        return false;
    }
    if (locations.empty())
    {
        cout << "ERROR: '" << path << "' contains no locations (is this dataset still empty?).\n";
        return false;
    }
    return true;
}

// Reads paths.txt. Each line:  fromId|toId|cost
bool loadPathsFile(string path)
{
    ifstream file(path.c_str());
    if (!file)
    {
        cout << "ERROR: cannot open '" << path << "'. Check the folder name and that the file exists.\n";
        return false;
    }

    string line;
    int lineNumber = 0;
    int errors = 0;

    while (getline(file, line))
    {
        lineNumber++;
        line = trim(line);
        if (line.empty() || line[0] == '#')
        {
            continue;
        }

        string where = path + ", line " + to_string(lineNumber);
        vector<string> pieces = splitLine(line);
        int from = 0;
        int to = 0;
        int cost = 0;

        if (pieces.size() != 3)
        {
            reportError(where, "expected 3 fields: fromId|toId|cost");
            errors++;
        }
        else if (!parseInt(pieces[0], from) || !parseInt(pieces[1], to))
        {
            reportError(where, "vertex ids must be numbers");
            errors++;
        }
        else if (!parseInt(pieces[2], cost))
        {
            reportError(where, "cost is not a number");
            errors++;
        }
        else if (!addEdge(from, to, cost, where))
        {
            errors++;
        }
    }

    if (errors > 0)
    {
        cout << errors << " error(s) in " << path << ". Fix them and try again.\n";
        return false;
    }
    return true;
}

// Warns about places with no connections and about a graph that is in separate pieces.
void checkGraph()
{
    int n = (int)locations.size();

    for (int v = 0; v < n; v++)
    {
        if (adj[v].empty())
        {
            cout << "WARNING: location '" << locations[v].name << "' has no connections (unreachable).\n";
        }
    }

    // Count the separate pieces (components) using a simple breadth-first search.
    vector<int> piece(n, -1);
    int pieceCount = 0;

    for (int start = 0; start < n; start++)
    {
        if (piece[start] != -1)
        {
            continue;
        }

        queue<int> waiting;
        waiting.push(start);
        piece[start] = pieceCount;

        while (!waiting.empty())
        {
            int u = waiting.front();
            waiting.pop();

            for (int i = 0; i < (int)adj[u].size(); i++)
            {
                int v = adj[u][i].destination;
                if (piece[v] == -1)
                {
                    piece[v] = pieceCount;
                    waiting.push(v);
                }
            }
        }
        pieceCount++;
    }

    if (pieceCount > 1)
    {
        cout << "WARNING: the graph has " << pieceCount << " separate parts. Some locations cannot reach each other.\n";
    }
}

// Loads <folder>/locations.txt and <folder>/paths.txt.
bool loadFromFolder(string folder)
{
    clearGraph();

    if (!loadLocationsFile(folder + "/locations.txt"))
    {
        return false;
    }
    if (!loadPathsFile(folder + "/paths.txt"))
    {
        return false;
    }
    checkGraph();
    return true;
}

// Looks for the data folder in a few likely places, so it works from different start folders.
string findDataFolder()
{
    vector<string> candidates;
    candidates.push_back("data/sample");
    candidates.push_back("SmartCampusNavigation/data/sample");
    candidates.push_back("../data/sample");
    candidates.push_back("../SmartCampusNavigation/data/sample");

    for (int i = 0; i < (int)candidates.size(); i++)
    {
        ifstream test((candidates[i] + "/locations.txt").c_str());
        if (test)
        {
            return candidates[i];
        }
    }
    return "";
}

// Builds the HYPOTHETICAL sample campus directly in code (same data as data/sample/*.txt).
// Used only when the data folder cannot be found, so the program always runs.
//   - 3 floors x 30 positions, staircase at position 15 (115, 215, 315)
//   - ground floor position 8 is a corridor junction (room 108 does not exist)
//   - basement corridor costs 8 and 12 are placeholders, not surveyed values
bool loadBuiltInSample()
{
    clearGraph();
    string where = "built-in sample";

    for (int level = 0; level < 3; level++)
    {
        for (int position = 1; position <= 30; position++)
        {
            int id = level * 30 + (position - 1);
            string label = to_string((level + 1) * 100 + position);
            bool added = false;

            if (level == 0 && position == 8)
            {
                added = addLocation(id, "JUNCTION", 0, "J0-08", where);
            }
            else if (position == 15)
            {
                added = addLocation(id, "STAIR", level, label, where);
            }
            else
            {
                added = addLocation(id, "ROOM", level, label, where);
            }

            if (!added)
            {
                return false;
            }
        }
    }

    if (!addLocation(90, "STAIR", -1, "STAIR-B1", where))
    {
        return false;
    }
    if (!addLocation(91, "STAIR", -2, "STAIR-B2", where))
    {
        return false;
    }
    if (!addLocation(92, "FACILITY", -1, "CANTEEN", where))
    {
        return false;
    }
    if (!addLocation(93, "FACILITY", -2, "PLAYGROUND", where))
    {
        return false;
    }

    // Corridors: each position is joined to the next one with cost 1.
    for (int level = 0; level < 3; level++)
    {
        for (int position = 1; position < 30; position++)
        {
            int first = level * 30 + (position - 1);
            if (!addEdge(first, first + 1, 1, where))
            {
                return false;
            }
        }
    }

    // Staircase chain: 115 - 215 - 315 and 115 - STAIR-B1 - STAIR-B2, cost 5 each.
    if (!addEdge(14, 44, 5, where))
    {
        return false;
    }
    if (!addEdge(44, 74, 5, where))
    {
        return false;
    }
    if (!addEdge(14, 90, 5, where))
    {
        return false;
    }
    if (!addEdge(90, 91, 5, where))
    {
        return false;
    }

    // Basement corridors (placeholder costs).
    if (!addEdge(90, 92, 8, where))
    {
        return false;
    }
    if (!addEdge(91, 93, 12, where))
    {
        return false;
    }

    checkGraph();
    return true;
}

// ----------------------------------------------------------------------------
// PART 5: Showing the graph
// ----------------------------------------------------------------------------

void printLocations()
{
    cout << "\n--- Campus Locations (by floor) ---\n";

    for (int floor = 2; floor >= -2; floor--)
    {
        cout << "\n" << floorName(floor) << ":\n";
        bool foundAny = false;

        for (int i = 0; i < (int)locations.size(); i++)
        {
            if (locations[i].floor == floor)
            {
                cout << "  " << describeLocation(i) << "\n";
                foundAny = true;
            }
        }

        if (!foundAny)
        {
            cout << "  (no locations)\n";
        }
    }
}

void printConnections()
{
    cout << "\n--- Campus Connections (" << edgeCount << " walkable links) ---\n";

    for (int u = 0; u < (int)locations.size(); u++)
    {
        for (int i = 0; i < (int)adj[u].size(); i++)
        {
            int v = adj[u][i].destination;
            if (u < v)      // every link is stored twice, so print it only once
            {
                cout << "  " << locations[u].name << " <-> " << locations[v].name
                     << "   cost " << adj[u][i].cost << "\n";
            }
        }
    }
}

// ----------------------------------------------------------------------------
// PART 6: Dijkstra's algorithm (adjacency list + priority queue)
//   Idea: always take the closest not-yet-finished place, then check whether
//   going through it makes its neighbours cheaper to reach.
//   Works because every cost is 1 or more (never negative).
//   Time: O((V + E) log V)
// ----------------------------------------------------------------------------
PathResult dijkstraPath(int source, int destination)
{
    int n = (int)locations.size();

    vector<int> dist(n, INF);       // dist[v]  = best known cost from source to v
    vector<int> parent(n, -1);      // parent[v] = the place we came from on the best route
    dist[source] = 0;

    // Priority queue of (distance, place). "greater" makes the SMALLEST distance come out first.
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> waiting;
    waiting.push(make_pair(0, source));

    while (!waiting.empty())
    {
        int d = waiting.top().first;
        int u = waiting.top().second;
        waiting.pop();

        if (d > dist[u])
        {
            continue;               // old entry: a cheaper route to u was already found
        }
        if (u == destination)
        {
            break;                  // the destination is finished, no need to look further
        }

        // Relax every connection leaving u.
        for (int i = 0; i < (int)adj[u].size(); i++)
        {
            int v = adj[u][i].destination;
            int newDistance = d + adj[u][i].cost;

            if (newDistance < dist[v])
            {
                dist[v] = newDistance;
                parent[v] = u;
                waiting.push(make_pair(newDistance, v));
            }
        }
    }

    PathResult result;
    result.reachable = false;
    result.distance = INF;

    if (dist[destination] >= INF)
    {
        return result;              // no route exists
    }

    result.reachable = true;
    result.distance = dist[destination];

    // Walk backwards from the destination using parent[], then reverse the list.
    int current = destination;
    while (current != -1)
    {
        result.route.push_back(current);
        current = parent[current];
    }
    reverse(result.route.begin(), result.route.end());
    return result;
}

// ----------------------------------------------------------------------------
// PART 7: Floyd-Warshall algorithm (adjacency matrix, all pairs)
//   Idea: for every place k, check whether going i -> k -> j is cheaper than
//   the best i -> j found so far.
//   Time: O(V^3)   Memory: O(V^2)
// ----------------------------------------------------------------------------
void floydWarshall()
{
    int n = (int)locations.size();

    fwDist.assign(n, vector<int>(n, INF));      // 1. everything starts at infinity
    fwNext.assign(n, vector<int>(n, -1));

    for (int i = 0; i < n; i++)                 // 2. the distance from a place to itself is 0
    {
        fwDist[i][i] = 0;
        fwNext[i][i] = i;
    }

    // 3. Copy the direct connections from the SAME adjacency list that Dijkstra uses.
    for (int u = 0; u < n; u++)
    {
        for (int i = 0; i < (int)adj[u].size(); i++)
        {
            int v = adj[u][i].destination;
            fwDist[u][v] = adj[u][i].cost;
            fwNext[u][v] = v;
        }
    }

    // 4. Try every place k as a stopover between every pair (i, j).
    for (int k = 0; k < n; k++)
    {
        for (int i = 0; i < n; i++)
        {
            if (fwDist[i][k] >= INF)
            {
                continue;                       // i cannot reach k, so k cannot help
            }
            for (int j = 0; j < n; j++)
            {
                if (fwDist[k][j] >= INF)
                {
                    continue;                   // k cannot reach j (also avoids overflow)
                }
                int throughK = fwDist[i][k] + fwDist[k][j];
                if (throughK < fwDist[i][j])
                {
                    fwDist[i][j] = throughK;
                    fwNext[i][j] = fwNext[i][k];    // first step toward j = first step toward k
                }
            }
        }
    }
}

// Builds a route from the fwNext table by following the "first step" again and again.
PathResult floydPath(int source, int destination)
{
    PathResult result;
    result.reachable = false;
    result.distance = INF;

    if (fwDist[source][destination] >= INF)
    {
        return result;                          // no route exists
    }

    result.reachable = true;
    result.distance = fwDist[source][destination];

    int current = source;
    result.route.push_back(current);
    while (current != destination)
    {
        current = fwNext[current][destination];
        result.route.push_back(current);
    }
    return result;
}

// ----------------------------------------------------------------------------
// PART 8: Keyboard input and showing a route
// ----------------------------------------------------------------------------

// Reads one word with cin and throws away the rest of the line.
// Returns false if the keyboard input has ended.
bool readToken(string& token)
{
    if (!(cin >> token))
    {
        return false;
    }
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
    return true;
}

// Asks the user for a location. Returns its id, or -1 (after printing the reason) if it is not valid.
int askLocation(string prompt)
{
    cout << prompt;

    string text;
    if (!readToken(text))
    {
        return -1;
    }
    text = trim(text);

    int id = findByLabel(text);
    if (id == -1)
    {
        int number = 0;
        if (parseInt(text, number))
        {
            if (!isSupportedRoomNumber(number))
            {
                cout << "Error: " << text << " is not a supported room number (valid: 101-130, 201-230, 301-330).\n";
            }
            else
            {
                cout << "Error: room " << text << " does not exist in the campus data.\n";
            }
        }
        else
        {
            cout << "Error: '" << text << "' is not a registered room or facility.\n";
        }
        return -1;
    }

    if (locations[id].type == JUNCTION)
    {
        cout << "Error: '" << text << "' is a corridor point, not a room or facility.\n";
        return -1;
    }
    return id;
}

// Prints the route one place per line, with a note wherever the floor changes.
void printRoute(int source, int destination, PathResult result)
{
    cout << "\nStarting Location: " << locations[source].name << "\n";
    cout << "Destination: " << locations[destination].name << "\n";

    if (!result.reachable)
    {
        cout << "\nNo route found: " << locations[destination].name
             << " cannot be reached from " << locations[source].name
             << " (a corridor connection is missing).\n";
        return;
    }

    cout << "\nShortest Route:\n";
    int floorChanges = 0;

    for (int i = 0; i < (int)result.route.size(); i++)
    {
        cout << "  " << describeLocation(result.route[i]) << "\n";

        if (i + 1 < (int)result.route.size())
        {
            int fromFloor = locations[result.route[i]].floor;
            int toFloor = locations[result.route[i + 1]].floor;

            if (fromFloor != toFloor)
            {
                if (toFloor > fromFloor)
                {
                    cout << "     >> Take the stairs UP to " << floorName(toFloor) << "\n";
                }
                else
                {
                    cout << "     >> Take the stairs DOWN to " << floorName(toFloor) << "\n";
                }
                floorChanges++;
            }
        }
    }

    cout << "\nFloor changes: " << floorChanges << "\n";
    cout << "Total Movement Cost: " << result.distance << "\n";
}

// ----------------------------------------------------------------------------
// PART 9: main - load the data, then show the menu
// ----------------------------------------------------------------------------
int main(int argc, char* argv[])
{
    cout << "Smart Campus Navigation System\n";

    // Step 1: find and load the campus data (no question asked).
    string folder = "";
    if (argc > 1)
    {
        folder = argv[1];               // optional: a folder name given on the command line
    }
    else
    {
        folder = findDataFolder();
    }

    if (folder.empty())
    {
        cout << "Note: data folder not found, using built-in HYPOTHETICAL sample data.\n";
        if (!loadBuiltInSample())
        {
            cout << "\nCould not load the built-in sample data.\n";
            return 1;
        }
        cout << "Loaded built-in sample: " << locations.size() << " locations, "
             << edgeCount << " connections.\n";
    }
    else
    {
        if (!loadFromFolder(folder))
        {
            cout << "\nCould not load the campus data from '" << folder << "'.\n";
            return 1;
        }
        cout << "Loaded data from '" << folder << "': " << locations.size()
             << " locations, " << edgeCount << " connections.\n";
    }

    // Step 2: Floyd-Warshall fills its tables once; every query then just reads them.
    floydWarshall();

    // Step 3: the menu.
    int choice = 0;
    while (choice != 5)
    {
        cout << "\n========================================\n";
        cout << "       SMART CAMPUS NAVIGATION SYSTEM\n";
        cout << "========================================\n";
        cout << "1. View locations\n";
        cout << "2. View connections\n";
        cout << "3. Shortest route (Dijkstra)\n";
        cout << "4. Shortest route (Floyd-Warshall)\n";
        cout << "5. Exit\n";
        cout << "Enter your choice: ";

        string input;
        if (!readToken(input))
        {
            break;                      // keyboard input ended
        }
        if (!parseInt(trim(input), choice))
        {
            choice = 0;                 // not a number
        }

        if (choice == 1)
        {
            printLocations();
        }
        else if (choice == 2)
        {
            printConnections();
        }
        else if (choice == 3 || choice == 4)
        {
            int source = askLocation("Enter starting location: ");
            if (source == -1)
            {
                continue;
            }
            int destination = askLocation("Enter destination: ");
            if (destination == -1)
            {
                continue;
            }

            PathResult result;
            if (choice == 3)
            {
                result = dijkstraPath(source, destination);
            }
            else
            {
                result = floydPath(source, destination);
            }
            printRoute(source, destination, result);
        }
        else if (choice != 5)
        {
            cout << "Invalid choice. Please enter 1-5.\n";
        }
    }

    cout << "Goodbye!\n";
    return 0;
}
