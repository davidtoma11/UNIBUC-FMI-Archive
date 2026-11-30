#include <map>
#include <cmath>
#include <memory>
#include <vector>
#include <cassert>
#include <numeric>
#include <climits>
#include <iostream>

struct Node {
   bool mark;
   int key, id, degree;
   Node *par, *child, *left, *right;

   Node(int key, int id): key(key), id(id), degree(0),
                       mark(false),
                       par(nullptr), child(nullptr),
                       left(this), right(this) {}
};

class FibonacciHeap {
    Node* min;
    int size;
    std::vector <int> elements;

    void link(Node* y, Node* x) {
        y-> left-> right = y-> right;
        y-> right-> left = y-> left;
        y-> par = x;

        if (!x-> child) {
            x-> child = y;
            y-> left = y-> right = y;
        } else {
            y-> left = x-> child;
            y-> right = x-> child-> right;
            x-> child-> right-> left = y;
            x-> child-> right = y;
        }
        x-> degree++;
        y-> mark = false;
    }

    void consolidate() {
        int max_degree = std::ceil(std::log2(size)) + 1;
        std::vector <Node*> degrees(max_degree, nullptr);

        std::vector<Node*> root_list;
        Node *cur = min;
        if (cur) {
            do {
                root_list.push_back(cur);
                cur = cur-> right;
            } while (cur != min);
        }

        for (Node *w : root_list) {
            Node *x = w;
            int d = x-> degree;
            while (degrees[d]) {
                Node *y = degrees[d];
                if (y-> key < x-> key) std::swap(x, y);
                link(y, x);
                degrees[d] = nullptr;
                d++;
            }
            degrees[d] = x;
        }

        min = nullptr;
        for (Node *w : degrees) {
            if (w) {
                if (!min || w-> key < min-> key) {
                    min = w;
                }
            }
        }
    }

    void cut(Node *x, Node *y) {
        if (x-> right == x) {
            y-> child = nullptr;
        } else {
            x-> left-> right = x-> right;
            x-> right-> left = x-> left;
            if (y-> child == x) y-> child = x-> right;
        }

        y-> degree--;

        x-> left = x-> right = x;
        x-> par = nullptr;
        x-> mark = false;

        min-> left-> right = x;
        x-> right = min;
        x-> left = min-> left;
        min-> left = x;

        if (x-> key < min-> key) min = x;
    }

    void cascading_cut(Node *y) {
        Node *z = y-> par;
        if (z) {
            if (!y-> mark) {
                y-> mark = true;
            } else {
                cut(y, z);
                cascading_cut(z);
            }
        }
    }

public:
    FibonacciHeap(): min(nullptr), size(0) {}

    Node* insert(int key, int id) {
        elements.push_back(id);
        Node *node = new Node(key, id);
        if (!min) {
            min = node;
        } else {
            min-> left-> right = node;
            node-> right = min;
            node-> left = min-> left;
            min-> left = node;
            if (key < min-> key) min = node;
        }
        size++;
        return node;
    }

    int get_size() {
        return size;
    }

    int extract_min() {
        if (!min) return INT_MAX;

        Node *z = min;
        if (z-> child) {
            Node *child = z-> child;
            do {
                Node *next = child-> right;
                child-> par = nullptr;
                min-> left-> right = child;
                child-> right = min;
                child-> left = min-> left;
                min-> left = child;
                child = next;
            } while (child != z-> child);
        }

        z-> left-> right = z-> right;
        z-> right-> left = z-> left;
        if (z == z-> right) {
            min = nullptr;
        } else {
            min = z-> right;
            consolidate();
        }
        size--;
        int min_key = z-> key;
        delete z;
        return min_key;
    }

    void decrease_key(Node *x, int delta) {
        x-> key -= delta;
        Node *y = x-> par;
        if (y && x-> key < y-> key) {
            cut(x, y);
            cascading_cut(y);
        }
        if (x-> key < min-> key) min = x;
    }

    void merge(int idx, std::map <int, std::pair <Node*, int>> &curr,
        FibonacciHeap &other) {
        if (!other.min) return;
        if (!min) {
            min = other.min;
            size = other.size;
        } else {
            Node *left = min-> left;
            Node *other_left = other.min-> left;

            min-> left = other_left;
            other_left-> right = min;

            left-> right = other.min;
            other.min-> left = left;

            if (other.min-> key < min-> key) min = other.min;
            size += other.size;
        }
        other.min = nullptr;
        other.size = 0;

        for (auto& id : other.elements) {
            elements.push_back(id);
            curr[id].second = idx;
        }
        other.elements.clear();
    }
};

std::vector <FibonacciHeap> heaps;
std::map <int, std::pair <Node*, int>> node_order;

int addition_count;
std::vector <int> perm;

void init(int N) {
   perm.resize(N);
   heaps.resize(N);
   iota(perm.begin(), perm.end(), 0);
   addition_count = -1;
}

void add(int i, int x) {
    i = perm[i];
    Node* node = heaps[i].insert(x, ++addition_count);
    node_order[addition_count] = {node, i};
}

int get_min(int i) {
    i = perm[i];
    return heaps[i].extract_min();
}

void decrease_key(int i, int x) {
    auto it = node_order.find(i);
    if (it != node_order.end()) {
        heaps[it-> second.second].decrease_key(it-> second.first, x);
    }
}

void merge_sets(int i, int j) {
    if (heaps[perm[j]].get_size() > heaps[perm[i]].get_size()) {
        heaps[perm[j]].merge(perm[j], node_order, heaps[perm[i]]);
        std::swap(perm[i], perm[j]);
    } else {
        heaps[perm[i]].merge(perm[i], node_order, heaps[perm[j]]);
    }
}

int main() {
    std::ios_base::sync_with_stdio(false);
    std::cin.tie(0);

    int N, _, op, i, j, x;

    std::cin >> N >> _;

    init(N);

    do {
        std::cin >> op >> i;
        switch(op) {
        case 1:
            std::cin >> x;
            add(i, x);
            break;
        case 2:
            std::cout << get_min(i) << '\n';
            break;
        case 3:
            std::cin >> x;
            decrease_key(i, x);
            break;
        case 4:
            std::cin >> j;
            merge_sets(i, j);
            break;
        }
    } while(_ -= 1);

    return 0;
}