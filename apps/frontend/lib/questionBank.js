export const QUESTION_BANK = [
  {
    "category": "Arrays",
    "questions": [
      {
        "id": "two-sum",
        "title": "Two Sum",
        "difficulty": "Easy",
        "description": "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`. You may assume exactly one solution exists, and you may not use the same element twice. Return the answer in any order.",
        "examples": [
          {
            "input": "nums = [2,7,11,15], target = 9",
            "output": "[0,1]",
            "explanation": "nums[0] + nums[1] == 9."
          },
          {
            "input": "nums = [3,2,4], target = 6",
            "output": "[1,2]",
            "explanation": "nums[1] + nums[2] == 6."
          }
        ],
        "constraints": [
          "2 <= nums.length <= 10^4",
          "-10^9 <= nums[i] <= 10^9",
          "-10^9 <= target <= 10^9",
          "Exactly one valid answer exists."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [2,7,11,15], target = 9",
            "expected": "[0,1]"
          },
          {
            "name": "Example 2",
            "input": "nums = [3,2,4], target = 6",
            "expected": "[1,2]"
          }
        ]
      },
      {
        "id": "best-time-to-buy-and-sell-stock",
        "title": "Best Time to Buy and Sell Stock",
        "difficulty": "Medium",
        "description": "You are given an array `prices` where `prices[i]` is the price of a stock on day `i`. Choose one day to buy and a later day to sell to maximize profit. Return the maximum profit, or `0` if no profitable transaction is possible.",
        "examples": [
          {
            "input": "prices = [7,1,5,3,6,4]",
            "output": "5",
            "explanation": "Buy at 1 and sell at 6."
          },
          {
            "input": "prices = [7,6,4,3,1]",
            "output": "0",
            "explanation": "No profitable sale exists."
          }
        ],
        "constraints": [
          "1 <= prices.length <= 10^5",
          "0 <= prices[i] <= 10^4"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "prices = [7,1,5,3,6,4]",
            "expected": "5"
          },
          {
            "name": "Example 2",
            "input": "prices = [7,6,4,3,1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "maximum-subarray",
        "title": "Maximum Subarray",
        "difficulty": "Medium",
        "description": "Given an integer array `nums`, find the contiguous non-empty subarray with the largest sum and return that sum.",
        "examples": [
          {
            "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
            "output": "6",
            "explanation": "[4,-1,2,1] has the largest sum."
          },
          {
            "input": "nums = [1]",
            "output": "1",
            "explanation": "The only subarray is [1]."
          }
        ],
        "constraints": [
          "1 <= nums.length <= 10^5",
          "-10^4 <= nums[i] <= 10^4"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
            "expected": "6"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "1"
          }
        ]
      },
      {
        "id": "product-of-array-except-self",
        "title": "Product of Array Except Self",
        "difficulty": "Medium",
        "description": "Given an integer array `nums`, return an array `answer` where `answer[i]` is the product of all elements of `nums` except `nums[i]`. Solve it without division and in O(n) time.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "[24,12,8,6]",
            "explanation": "Each position contains the product of every other value."
          },
          {
            "input": "nums = [-1,1,0,-3,3]",
            "output": "[0,0,9,0,0]",
            "explanation": "The zero affects every product except its own index."
          }
        ],
        "constraints": [
          "2 <= nums.length <= 10^5",
          "-30 <= nums[i] <= 30",
          "The product of any prefix or suffix fits in a 32-bit integer."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "[24,12,8,6]"
          },
          {
            "name": "Example 2",
            "input": "nums = [-1,1,0,-3,3]",
            "expected": "[0,0,9,0,0]"
          }
        ]
      },
      {
        "id": "merge-intervals",
        "title": "Merge Intervals",
        "difficulty": "Medium",
        "description": "Given an array of intervals where `intervals[i] = [start, end]`, merge all overlapping intervals and return the non-overlapping intervals that cover all ranges.",
        "examples": [
          {
            "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
            "output": "[[1,6],[8,10],[15,18]]",
            "explanation": "[1,3] and [2,6] overlap."
          },
          {
            "input": "intervals = [[1,4],[4,5]]",
            "output": "[[1,5]]",
            "explanation": "Touching endpoints are merged."
          }
        ],
        "constraints": [
          "1 <= intervals.length <= 10^4",
          "intervals[i].length == 2",
          "0 <= start <= end <= 10^4"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
            "expected": "[[1,6],[8,10],[15,18]]"
          },
          {
            "name": "Example 2",
            "input": "intervals = [[1,4],[4,5]]",
            "expected": "[[1,5]]"
          }
        ]
      },
      {
        "id": "rotate-array",
        "title": "Rotate Array",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Rotate Array** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Rotate Array rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "missing-number",
        "title": "Missing Number",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Missing Number** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Missing Number rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "majority-element",
        "title": "Majority Element",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Majority Element** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Majority Element rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "set-matrix-zeroes",
        "title": "Set Matrix Zeroes",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Set Matrix Zeroes** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Set Matrix Zeroes rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "trapping-rain-water",
        "title": "Trapping Rain Water",
        "difficulty": "Medium",
        "description": "Given `height`, where each element represents an elevation bar of width 1, compute how much water can be trapped after raining.",
        "examples": [
          {
            "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
            "output": "6",
            "explanation": "Six units of water are trapped."
          },
          {
            "input": "height = [4,2,0,3,2,5]",
            "output": "9",
            "explanation": "Water accumulates between taller bars."
          }
        ],
        "constraints": [
          "1 <= height.length <= 2 * 10^4",
          "0 <= height[i] <= 10^5"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
            "expected": "6"
          },
          {
            "name": "Example 2",
            "input": "height = [4,2,0,3,2,5]",
            "expected": "9"
          }
        ]
      }
    ]
  },
  {
    "category": "Strings",
    "questions": [
      {
        "id": "valid-anagram",
        "title": "Valid Anagram",
        "difficulty": "Easy",
        "description": "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, otherwise return `false`. An anagram uses the exact same characters with the exact same frequencies.",
        "examples": [
          {
            "input": "s = \"anagram\", t = \"nagaram\"",
            "output": "true",
            "explanation": "Both strings contain the same letters."
          },
          {
            "input": "s = \"rat\", t = \"car\"",
            "output": "false",
            "explanation": "The character counts differ."
          }
        ],
        "constraints": [
          "1 <= s.length, t.length <= 5 * 10^4",
          "s and t consist of lowercase English letters."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"anagram\", t = \"nagaram\"",
            "expected": "true"
          },
          {
            "name": "Example 2",
            "input": "s = \"rat\", t = \"car\"",
            "expected": "false"
          }
        ]
      },
      {
        "id": "valid-palindrome",
        "title": "Valid Palindrome",
        "difficulty": "Easy",
        "description": "Given a string `s`, return `true` if it reads the same forward and backward after converting uppercase letters to lowercase and removing all non-alphanumeric characters.",
        "examples": [
          {
            "input": "s = \"A man, a plan, a canal: Panama\"",
            "output": "true",
            "explanation": "amanaplanacanalpanama is a palindrome."
          },
          {
            "input": "s = \"race a car\"",
            "output": "false",
            "explanation": "raceacar is not a palindrome."
          }
        ],
        "constraints": [
          "1 <= s.length <= 2 * 10^5",
          "s consists of printable ASCII characters."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"A man, a plan, a canal: Panama\"",
            "expected": "true"
          },
          {
            "name": "Example 2",
            "input": "s = \"race a car\"",
            "expected": "false"
          }
        ]
      },
      {
        "id": "longest-substring-without-repeating-characters",
        "title": "Longest Substring Without Repeating Characters",
        "difficulty": "Medium",
        "description": "Given one or more strings, implement **Longest Substring Without Repeating Characters**. Return the value requested by the problem while preserving character order rules, duplicate handling, and case-sensitivity described by the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Longest Substring Without Repeating Characters rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "group-anagrams",
        "title": "Group Anagrams",
        "difficulty": "Medium",
        "description": "Given one or more strings, implement **Group Anagrams**. Return the value requested by the problem while preserving character order rules, duplicate handling, and case-sensitivity described by the examples.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Group Anagrams."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "longest-palindromic-substring",
        "title": "Longest Palindromic Substring",
        "difficulty": "Medium",
        "description": "Given one or more strings, implement **Longest Palindromic Substring**. Return the value requested by the problem while preserving character order rules, duplicate handling, and case-sensitivity described by the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Longest Palindromic Substring rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "string-compression",
        "title": "String Compression",
        "difficulty": "Medium",
        "description": "Given one or more strings, implement **String Compression**. Return the value requested by the problem while preserving character order rules, duplicate handling, and case-sensitivity described by the examples.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to String Compression."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "minimum-window-substring",
        "title": "Minimum Window Substring",
        "difficulty": "Medium",
        "description": "Given strings `s` and `t`, return the smallest substring of `s` that contains every character of `t` including duplicates. Return an empty string if no such window exists.",
        "examples": [
          {
            "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
            "output": "\"BANC\"",
            "explanation": "BANC is the minimum valid window."
          },
          {
            "input": "s = \"a\", t = \"aa\"",
            "output": "\"\"",
            "explanation": "s does not contain two a characters."
          }
        ],
        "constraints": [
          "1 <= s.length, t.length <= 10^5",
          "s and t consist of English letters."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
            "expected": "\"BANC\""
          },
          {
            "name": "Example 2",
            "input": "s = \"a\", t = \"aa\"",
            "expected": "\"\""
          }
        ]
      },
      {
        "id": "implement-strstr",
        "title": "Implement strStr()",
        "difficulty": "Medium",
        "description": "Given one or more strings, implement **Implement strStr**. Return the value requested by the problem while preserving character order rules, duplicate handling, and case-sensitivity described by the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Implement strStr() rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "reverse-words-in-a-string",
        "title": "Reverse Words in a String",
        "difficulty": "Medium",
        "description": "Given one or more strings, implement **Reverse Words in a String**. Return the value requested by the problem while preserving character order rules, duplicate handling, and case-sensitivity described by the examples.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Reverse Words in a String."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "decode-string",
        "title": "Decode String",
        "difficulty": "Medium",
        "description": "Given an encoded string, return its decoded form. The encoding rule is `k[encoded_string]`, where the substring inside brackets is repeated exactly `k` times.",
        "examples": [
          {
            "input": "s = \"3[a]2[bc]\"",
            "output": "\"aaabcbc\"",
            "explanation": "Repeat a three times and bc twice."
          },
          {
            "input": "s = \"3[a2[c]]\"",
            "output": "\"accaccacc\"",
            "explanation": "Nested encodings are decoded inside out."
          }
        ],
        "constraints": [
          "1 <= s.length <= 30",
          "All integers are positive.",
          "The decoded output length fits in memory."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"3[a]2[bc]\"",
            "expected": "\"aaabcbc\""
          },
          {
            "name": "Example 2",
            "input": "s = \"3[a2[c]]\"",
            "expected": "\"accaccacc\""
          }
        ]
      }
    ]
  },
  {
    "category": "Linked List",
    "questions": [
      {
        "id": "reverse-linked-list",
        "title": "Reverse Linked List",
        "difficulty": "Easy",
        "description": "Given the `head` of a singly linked list, reverse the list and return the new head.",
        "examples": [
          {
            "input": "head = [1,2,3,4,5]",
            "output": "[5,4,3,2,1]",
            "explanation": "The links are reversed."
          },
          {
            "input": "head = [1,2]",
            "output": "[2,1]",
            "explanation": "The second node becomes the head."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 5000",
          "-5000 <= Node.val <= 5000"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4,5]",
            "expected": "[5,4,3,2,1]"
          },
          {
            "name": "Example 2",
            "input": "head = [1,2]",
            "expected": "[2,1]"
          }
        ]
      },
      {
        "id": "middle-of-linked-list",
        "title": "Middle of Linked List",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Middle of Linked List**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the Middle of Linked List operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      },
      {
        "id": "linked-list-cycle",
        "title": "Linked List Cycle",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Linked List Cycle**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the Linked List Cycle operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      },
      {
        "id": "merge-two-sorted-lists",
        "title": "Merge Two Sorted Lists",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Merge Two Sorted Lists**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the Merge Two Sorted Lists operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      },
      {
        "id": "remove-nth-node-from-end",
        "title": "Remove Nth Node From End",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Remove Nth Node From End**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Remove Nth Node From End rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "palindrome-linked-list",
        "title": "Palindrome Linked List",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Palindrome Linked List**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the Palindrome Linked List operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      },
      {
        "id": "intersection-of-two-linked-lists",
        "title": "Intersection of Two Linked Lists",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Intersection of Two Linked Lists**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the Intersection of Two Linked Lists operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      },
      {
        "id": "add-two-numbers",
        "title": "Add Two Numbers",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Add Two Numbers**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Add Two Numbers rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "copy-list-with-random-pointer",
        "title": "Copy List with Random Pointer",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **Copy List with Random Pointer**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the Copy List with Random Pointer operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      },
      {
        "id": "lru-cache",
        "title": "LRU Cache",
        "difficulty": "Medium",
        "description": "Given the head of a singly linked list and any additional parameters, implement **LRU Cache**. Return the required node, list, or value while preserving valid node links and handling empty or single-node lists.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the LRU Cache operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "Do not create cycles unless the problem asks for them."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      }
    ]
  },
  {
    "category": "Stack",
    "questions": [
      {
        "id": "valid-parentheses",
        "title": "Valid Parentheses",
        "difficulty": "Medium",
        "description": "Given a string `s` containing only brackets `()[]{}`, determine whether every opening bracket is closed by the same type of bracket in the correct order.",
        "examples": [
          {
            "input": "s = \"()[]{}\"",
            "output": "true",
            "explanation": "All brackets are matched."
          },
          {
            "input": "s = \"(]\"",
            "output": "false",
            "explanation": "The brackets have different types."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^4",
          "s consists only of parentheses, brackets, and braces."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"()[]{}\"",
            "expected": "true"
          },
          {
            "name": "Example 2",
            "input": "s = \"(]\"",
            "expected": "false"
          }
        ]
      },
      {
        "id": "min-stack",
        "title": "Min Stack",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Min Stack**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "output": "[null,null,2]",
            "explanation": "Simulate the Min Stack data structure."
          },
          {
            "input": "operations = [\"empty\"]",
            "output": "0",
            "explanation": "Return the correct state for no stored values."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "expected": "[null,null,2]"
          },
          {
            "name": "Example 2",
            "input": "operations = [\"empty\"]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "next-greater-element",
        "title": "Next Greater Element",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Next Greater Element**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Next Greater Element rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "daily-temperatures",
        "title": "Daily Temperatures",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Daily Temperatures**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Daily Temperatures rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "largest-rectangle-in-histogram",
        "title": "Largest Rectangle in Histogram",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Largest Rectangle in Histogram**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Largest Rectangle in Histogram rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "evaluate-reverse-polish-notation",
        "title": "Evaluate Reverse Polish Notation",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Evaluate Reverse Polish Notation**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Evaluate Reverse Polish Notation rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "remove-k-digits",
        "title": "Remove K Digits",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Remove K Digits**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Remove K Digits rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "decode-string",
        "title": "Decode String",
        "difficulty": "Medium",
        "description": "Given an encoded string, return its decoded form. The encoding rule is `k[encoded_string]`, where the substring inside brackets is repeated exactly `k` times.",
        "examples": [
          {
            "input": "s = \"3[a]2[bc]\"",
            "output": "\"aaabcbc\"",
            "explanation": "Repeat a three times and bc twice."
          },
          {
            "input": "s = \"3[a2[c]]\"",
            "output": "\"accaccacc\"",
            "explanation": "Nested encodings are decoded inside out."
          }
        ],
        "constraints": [
          "1 <= s.length <= 30",
          "All integers are positive.",
          "The decoded output length fits in memory."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"3[a]2[bc]\"",
            "expected": "\"aaabcbc\""
          },
          {
            "name": "Example 2",
            "input": "s = \"3[a2[c]]\"",
            "expected": "\"accaccacc\""
          }
        ]
      },
      {
        "id": "asteroid-collision",
        "title": "Asteroid Collision",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Asteroid Collision**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Asteroid Collision rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "basic-calculator",
        "title": "Basic Calculator",
        "difficulty": "Medium",
        "description": "Use stack-based reasoning to implement **Basic Calculator**. Process the input from left to right unless the examples imply otherwise, and return the requested value after all operations are applied.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Basic Calculator rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Queue",
    "questions": [
      {
        "id": "implement-queue-using-stacks",
        "title": "Implement Queue using Stacks",
        "difficulty": "Medium",
        "description": "Implement **Implement Queue using Stacks** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "output": "[null,null,2]",
            "explanation": "Simulate the Implement Queue using Stacks data structure."
          },
          {
            "input": "operations = [\"empty\"]",
            "output": "0",
            "explanation": "Return the correct state for no stored values."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "expected": "[null,null,2]"
          },
          {
            "name": "Example 2",
            "input": "operations = [\"empty\"]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "number-of-recent-calls",
        "title": "Number of Recent Calls",
        "difficulty": "Medium",
        "description": "Implement **Number of Recent Calls** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "output": "[null,null,2]",
            "explanation": "Simulate the Number of Recent Calls data structure."
          },
          {
            "input": "operations = [\"empty\"]",
            "output": "0",
            "explanation": "Return the correct state for no stored values."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "expected": "[null,null,2]"
          },
          {
            "name": "Example 2",
            "input": "operations = [\"empty\"]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "sliding-window-maximum",
        "title": "Sliding Window Maximum",
        "difficulty": "Medium",
        "description": "Implement **Sliding Window Maximum** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Sliding Window Maximum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "first-unique-character-stream",
        "title": "First Unique Character Stream",
        "difficulty": "Medium",
        "description": "Implement **First Unique Character Stream** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the First Unique Character Stream rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "design-circular-queue",
        "title": "Design Circular Queue",
        "difficulty": "Medium",
        "description": "Implement **Design Circular Queue** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "output": "[null,null,2]",
            "explanation": "Simulate the Design Circular Queue data structure."
          },
          {
            "input": "operations = [\"empty\"]",
            "output": "0",
            "explanation": "Return the correct state for no stored values."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "operations = [\"push\",\"push\",\"pop\"], values = [1,2,null]",
            "expected": "[null,null,2]"
          },
          {
            "name": "Example 2",
            "input": "operations = [\"empty\"]",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Binary Search",
    "questions": []
  },
  {
    "category": "Binary Search",
    "questions": [
      {
        "id": "search-insert-position",
        "title": "Search Insert Position",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Search Insert Position** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Search Insert Position rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "first-bad-version",
        "title": "First Bad Version",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **First Bad Version** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the First Bad Version rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "search-in-rotated-sorted-array",
        "title": "Search in Rotated Sorted Array",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Search in Rotated Sorted Array** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Search in Rotated Sorted Array rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "find-peak-element",
        "title": "Find Peak Element",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Find Peak Element** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Find Peak Element rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "koko-eating-bananas",
        "title": "Koko Eating Bananas",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Koko Eating Bananas** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Koko Eating Bananas rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "capacity-to-ship-packages",
        "title": "Capacity To Ship Packages",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Capacity To Ship Packages** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Capacity To Ship Packages rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "median-of-two-sorted-arrays",
        "title": "Median of Two Sorted Arrays",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Median of Two Sorted Arrays** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Median of Two Sorted Arrays rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "split-array-largest-sum",
        "title": "Split Array Largest Sum",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Split Array Largest Sum** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Split Array Largest Sum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "find-minimum-in-rotated-sorted-array",
        "title": "Find Minimum in Rotated Sorted Array",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Find Minimum in Rotated Sorted Array** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Find Minimum in Rotated Sorted Array rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Recursion & Backtracking",
    "questions": [
      {
        "id": "subsets",
        "title": "Subsets",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Subsets** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Subsets rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "permutations",
        "title": "Permutations",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Permutations** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Permutations rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "combination-sum",
        "title": "Combination Sum",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Combination Sum** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Combination Sum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "n-queens",
        "title": "N Queens",
        "difficulty": "Medium",
        "description": "Generate every valid result for **N Queens** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the N Queens rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "word-search",
        "title": "Word Search",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Word Search** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Word Search."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "generate-parentheses",
        "title": "Generate Parentheses",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Generate Parentheses** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Generate Parentheses rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "letter-combinations-of-phone-number",
        "title": "Letter Combinations of Phone Number",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Letter Combinations of Phone Number** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Letter Combinations of Phone Number rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "sudoku-solver",
        "title": "Sudoku Solver",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Sudoku Solver** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Sudoku Solver rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "palindrome-partitioning",
        "title": "Palindrome Partitioning",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Palindrome Partitioning** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Palindrome Partitioning."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "restore-ip-addresses",
        "title": "Restore IP Addresses",
        "difficulty": "Medium",
        "description": "Generate every valid result for **Restore IP Addresses** using recursion or backtracking. Return all unique solutions in any order unless the examples require a specific order.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Restore IP Addresses rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Trees",
    "questions": [
      {
        "id": "maximum-depth-of-binary-tree",
        "title": "Maximum Depth of Binary Tree",
        "difficulty": "Medium",
        "description": "Implement **Maximum Depth of Binary Tree** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Maximum Depth of Binary Tree rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "same-tree",
        "title": "Same Tree",
        "difficulty": "Medium",
        "description": "Implement **Same Tree** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Same Tree rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "invert-binary-tree",
        "title": "Invert Binary Tree",
        "difficulty": "Medium",
        "description": "Implement **Invert Binary Tree** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Invert Binary Tree rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "diameter-of-binary-tree",
        "title": "Diameter of Binary Tree",
        "difficulty": "Medium",
        "description": "Implement **Diameter of Binary Tree** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Diameter of Binary Tree rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "balanced-binary-tree",
        "title": "Balanced Binary Tree",
        "difficulty": "Medium",
        "description": "Implement **Balanced Binary Tree** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Balanced Binary Tree rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "binary-tree-level-order-traversal",
        "title": "Binary Tree Level Order Traversal",
        "difficulty": "Medium",
        "description": "Implement **Binary Tree Level Order Traversal** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Binary Tree Level Order Traversal rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "lowest-common-ancestor",
        "title": "Lowest Common Ancestor",
        "difficulty": "Medium",
        "description": "Implement **Lowest Common Ancestor** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Lowest Common Ancestor rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "path-sum",
        "title": "Path Sum",
        "difficulty": "Medium",
        "description": "Implement **Path Sum** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Path Sum rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "validate-bst",
        "title": "Validate BST",
        "difficulty": "Medium",
        "description": "Implement **Validate BST** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Validate BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "kth-smallest-element-in-bst",
        "title": "Kth Smallest Element in BST",
        "difficulty": "Medium",
        "description": "Implement **Kth Smallest Element in BST** according to the function signature. Return the required result for the supplied input and handle edge cases shown in the examples.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Kth Smallest Element in BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Binary Search Trees (BST)",
    "questions": [
      {
        "id": "search-in-bst",
        "title": "Search in BST",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Search in BST** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Search in BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "insert-into-bst",
        "title": "Insert into BST",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Insert into BST** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Insert into BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "delete-node-in-bst",
        "title": "Delete Node in BST",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Delete Node in BST** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Delete Node in BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "validate-bst",
        "title": "Validate BST",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Validate BST** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Validate BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "kth-smallest-element",
        "title": "Kth Smallest Element",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Kth Smallest Element** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Kth Smallest Element rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "lowest-common-ancestor-of-bst",
        "title": "Lowest Common Ancestor of BST",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Lowest Common Ancestor of BST** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Lowest Common Ancestor of BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "convert-sorted-array-to-bst",
        "title": "Convert Sorted Array to BST",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Convert Sorted Array to BST** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Convert Sorted Array to BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "recover-bst",
        "title": "Recover BST",
        "difficulty": "Medium",
        "description": "Given a sorted, rotated, or monotonic search space, implement **Recover BST** using binary-search reasoning. Return the requested index, value, or minimum feasible answer.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Recover BST rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "0 <= number of nodes <= 10^5",
          "-10^9 <= Node.val <= 10^9",
          "The tree structure is valid."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Heap / Priority Queue",
    "questions": [
      {
        "id": "kth-largest-element",
        "title": "Kth Largest Element",
        "difficulty": "Medium",
        "description": "Implement **Kth Largest Element** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Kth Largest Element rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "top-k-frequent-elements",
        "title": "Top K Frequent Elements",
        "difficulty": "Medium",
        "description": "Implement **Top K Frequent Elements** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Top K Frequent Elements rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "last-stone-weight",
        "title": "Last Stone Weight",
        "difficulty": "Medium",
        "description": "Implement **Last Stone Weight** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Last Stone Weight rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "merge-k-sorted-lists",
        "title": "Merge K Sorted Lists",
        "difficulty": "Medium",
        "description": "Implement **Merge K Sorted Lists** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "head = [1,2,3,4]",
            "output": "expected list result",
            "explanation": "Apply the Merge K Sorted Lists operation to the list."
          },
          {
            "input": "head = []",
            "output": "[]",
            "explanation": "Empty input should be handled."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "head = [1,2,3,4]",
            "expected": "expected list result"
          },
          {
            "name": "Example 2",
            "input": "head = []",
            "expected": "[]"
          }
        ]
      },
      {
        "id": "find-median-from-data-stream",
        "title": "Find Median from Data Stream",
        "difficulty": "Medium",
        "description": "Implement **Find Median from Data Stream** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Find Median from Data Stream rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "task-scheduler",
        "title": "Task Scheduler",
        "difficulty": "Medium",
        "description": "Implement **Task Scheduler** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Task Scheduler rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "k-closest-points-to-origin",
        "title": "K Closest Points to Origin",
        "difficulty": "Medium",
        "description": "Implement **K Closest Points to Origin** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the K Closest Points to Origin rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "ipo",
        "title": "IPO",
        "difficulty": "Medium",
        "description": "Implement **IPO** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the IPO rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "smallest-range-covering-elements",
        "title": "Smallest Range Covering Elements",
        "difficulty": "Medium",
        "description": "Implement **Smallest Range Covering Elements** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Smallest Range Covering Elements rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "reorganize-string",
        "title": "Reorganize String",
        "difficulty": "Medium",
        "description": "Implement **Reorganize String** using queue semantics. Support the operations or stream behavior shown in the examples and keep the amortized runtime efficient for long input sequences.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Reorganize String."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Graphs",
    "questions": [
      {
        "id": "number-of-islands",
        "title": "Number of Islands",
        "difficulty": "Medium",
        "description": "Given an `m x n` grid of `1`s (land) and `0`s (water), return the number of islands. An island is formed by horizontally or vertically adjacent land cells.",
        "examples": [
          {
            "input": "grid = [[\"1\",\"1\",\"0\"],[\"0\",\"1\",\"0\"],[\"0\",\"0\",\"1\"]]",
            "output": "2",
            "explanation": "There are two disconnected land masses."
          },
          {
            "input": "grid = [[\"1\",\"1\"],[\"1\",\"1\"]]",
            "output": "1",
            "explanation": "All land is connected."
          }
        ],
        "constraints": [
          "1 <= m, n <= 300",
          "grid[i][j] is \"0\" or \"1\""
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "grid = [[\"1\",\"1\",\"0\"],[\"0\",\"1\",\"0\"],[\"0\",\"0\",\"1\"]]",
            "expected": "2"
          },
          {
            "name": "Example 2",
            "input": "grid = [[\"1\",\"1\"],[\"1\",\"1\"]]",
            "expected": "1"
          }
        ]
      },
      {
        "id": "max-area-of-island",
        "title": "Max Area of Island",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Max Area of Island**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Max Area of Island."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "clone-graph",
        "title": "Clone Graph",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Clone Graph**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Clone Graph."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "flood-fill",
        "title": "Flood Fill",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Flood Fill**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Flood Fill."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "rotting-oranges",
        "title": "Rotting Oranges",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Rotting Oranges**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Rotting Oranges."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "course-schedule",
        "title": "Course Schedule",
        "difficulty": "Medium",
        "description": "You are given `numCourses` courses and prerequisite pairs `[a, b]` meaning course `b` must be completed before course `a`. Return `true` if it is possible to finish all courses.",
        "examples": [
          {
            "input": "numCourses = 2, prerequisites = [[1,0]]",
            "output": "true",
            "explanation": "Take course 0, then course 1."
          },
          {
            "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
            "output": "false",
            "explanation": "The prerequisites form a cycle."
          }
        ],
        "constraints": [
          "1 <= numCourses <= 2000",
          "0 <= prerequisites.length <= 5000",
          "prerequisites[i].length == 2"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "numCourses = 2, prerequisites = [[1,0]]",
            "expected": "true"
          },
          {
            "name": "Example 2",
            "input": "numCourses = 2, prerequisites = [[1,0],[0,1]]",
            "expected": "false"
          }
        ]
      },
      {
        "id": "number-of-provinces",
        "title": "Number of Provinces",
        "difficulty": "Medium",
        "description": "There are `n` cities. Some cities are connected directly, and connected cities belong to the same province. You are given an `n x n` matrix `isConnected` where `isConnected[i][j] = 1` means city `i` and city `j` are directly connected. Return the total number of provinces.",
        "examples": [
          {
            "input": "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
            "output": "2",
            "explanation": "Cities 0 and 1 form one province, and city 2 forms another."
          },
          {
            "input": "isConnected = [[1,0,0],[0,1,0],[0,0,1]]",
            "output": "3",
            "explanation": "No city is connected to another city."
          }
        ],
        "constraints": [
          "1 <= n <= 200",
          "n == isConnected.length",
          "n == isConnected[i].length",
          "isConnected[i][j] is 0 or 1",
          "isConnected[i][i] == 1",
          "isConnected[i][j] == isConnected[j][i]"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
            "expected": "2"
          },
          {
            "name": "Example 2",
            "input": "isConnected = [[1,0,0],[0,1,0],[0,0,1]]",
            "expected": "3"
          }
        ]
      },
      {
        "id": "surrounded-regions",
        "title": "Surrounded Regions",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Surrounded Regions**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Surrounded Regions."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "pacific-atlantic-water-flow",
        "title": "Pacific Atlantic Water Flow",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Pacific Atlantic Water Flow**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Pacific Atlantic Water Flow."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "number-of-enclaves",
        "title": "Number of Enclaves",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Number of Enclaves**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Number of Enclaves."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Advanced Graphs",
    "questions": [
      {
        "id": "network-delay-time",
        "title": "Network Delay Time",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Network Delay Time**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Network Delay Time."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "path-with-minimum-effort",
        "title": "Path With Minimum Effort",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Path With Minimum Effort**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Path With Minimum Effort."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "cheapest-flights-within-k-stops",
        "title": "Cheapest Flights Within K Stops",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Cheapest Flights Within K Stops**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Cheapest Flights Within K Stops."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "dijkstra-algorithm",
        "title": "Dijkstra Algorithm",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Dijkstra Algorithm**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Dijkstra Algorithm."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "bellman-ford",
        "title": "Bellman Ford",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Bellman Ford**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Bellman Ford."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "floyd-warshall",
        "title": "Floyd Warshall",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Floyd Warshall**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Floyd Warshall."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "minimum-spanning-tree",
        "title": "Minimum Spanning Tree",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Minimum Spanning Tree**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Minimum Spanning Tree rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "accounts-merge",
        "title": "Accounts Merge",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Accounts Merge**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Accounts Merge."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "redundant-connection",
        "title": "Redundant Connection",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Redundant Connection**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Redundant Connection."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "alien-dictionary",
        "title": "Alien Dictionary",
        "difficulty": "Medium",
        "description": "Given a graph, grid, or dependency list, implement **Alien Dictionary**. Traverse reachable nodes safely, avoid revisiting states, and return the requested connectivity, ordering, or count.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Alien Dictionary."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Dynamic Programming",
    "questions": [
      {
        "id": "climbing-stairs",
        "title": "Climbing Stairs",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Climbing Stairs**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Climbing Stairs rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "fibonacci-number",
        "title": "Fibonacci Number",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Fibonacci Number**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Fibonacci Number rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "min-cost-climbing-stairs",
        "title": "Min Cost Climbing Stairs",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Min Cost Climbing Stairs**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Min Cost Climbing Stairs rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "house-robber",
        "title": "House Robber",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **House Robber**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the House Robber rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "house-robber-ii",
        "title": "House Robber II",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **House Robber II**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the House Robber II rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "coin-change",
        "title": "Coin Change",
        "difficulty": "Medium",
        "description": "Given coin denominations `coins` and an integer `amount`, return the fewest number of coins needed to make that amount. Return `-1` if the amount cannot be made.",
        "examples": [
          {
            "input": "coins = [1,2,5], amount = 11",
            "output": "3",
            "explanation": "11 = 5 + 5 + 1."
          },
          {
            "input": "coins = [2], amount = 3",
            "output": "-1",
            "explanation": "No combination can make 3."
          }
        ],
        "constraints": [
          "1 <= coins.length <= 12",
          "1 <= coins[i] <= 2^31 - 1",
          "0 <= amount <= 10^4"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "coins = [1,2,5], amount = 11",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "coins = [2], amount = 3",
            "expected": "-1"
          }
        ]
      },
      {
        "id": "longest-increasing-subsequence",
        "title": "Longest Increasing Subsequence",
        "difficulty": "Medium",
        "description": "Given an integer array `nums`, return the length of the longest strictly increasing subsequence.",
        "examples": [
          {
            "input": "nums = [10,9,2,5,3,7,101,18]",
            "output": "4",
            "explanation": "[2,3,7,101] is one valid subsequence."
          },
          {
            "input": "nums = [7,7,7,7]",
            "output": "1",
            "explanation": "Equal values are not strictly increasing."
          }
        ],
        "constraints": [
          "1 <= nums.length <= 2500",
          "-10^4 <= nums[i] <= 10^4"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [10,9,2,5,3,7,101,18]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [7,7,7,7]",
            "expected": "1"
          }
        ]
      },
      {
        "id": "partition-equal-subset-sum",
        "title": "Partition Equal Subset Sum",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Partition Equal Subset Sum**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Partition Equal Subset Sum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "unique-paths",
        "title": "Unique Paths",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Unique Paths**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Unique Paths."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "target-sum",
        "title": "Target Sum",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Target Sum**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Target Sum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "0-1-knapsack",
        "title": "0/1 Knapsack",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **zero-one Knapsack**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the 0/1 Knapsack rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "longest-common-subsequence",
        "title": "Longest Common Subsequence",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Longest Common Subsequence**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Longest Common Subsequence rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "edit-distance",
        "title": "Edit Distance",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Edit Distance**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Edit Distance rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "burst-balloons",
        "title": "Burst Balloons",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Burst Balloons**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Burst Balloons rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "regular-expression-matching",
        "title": "Regular Expression Matching",
        "difficulty": "Medium",
        "description": "Use dynamic programming to implement **Regular Expression Matching**. Define subproblems clearly, reuse overlapping results, and return the optimal count, length, cost, or boolean answer.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Regular Expression Matching rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "Input values are within 32-bit signed integer range.",
          "Return the optimal value requested."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Sliding Window",
    "questions": [
      {
        "id": "maximum-average-subarray-i",
        "title": "Maximum Average Subarray I",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Maximum Average Subarray I** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Maximum Average Subarray I rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "longest-substring-without-repeating-characters",
        "title": "Longest Substring Without Repeating Characters",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Longest Substring Without Repeating Characters** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Longest Substring Without Repeating Characters rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "permutation-in-string",
        "title": "Permutation in String",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Permutation in String** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Permutation in String."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "minimum-window-substring",
        "title": "Minimum Window Substring",
        "difficulty": "Medium",
        "description": "Given strings `s` and `t`, return the smallest substring of `s` that contains every character of `t` including duplicates. Return an empty string if no such window exists.",
        "examples": [
          {
            "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
            "output": "\"BANC\"",
            "explanation": "BANC is the minimum valid window."
          },
          {
            "input": "s = \"a\", t = \"aa\"",
            "output": "\"\"",
            "explanation": "s does not contain two a characters."
          }
        ],
        "constraints": [
          "1 <= s.length, t.length <= 10^5",
          "s and t consist of English letters."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"ADOBECODEBANC\", t = \"ABC\"",
            "expected": "\"BANC\""
          },
          {
            "name": "Example 2",
            "input": "s = \"a\", t = \"aa\"",
            "expected": "\"\""
          }
        ]
      },
      {
        "id": "longest-repeating-character-replacement",
        "title": "Longest Repeating Character Replacement",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Longest Repeating Character Replacement** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Longest Repeating Character Replacement."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "fruit-into-baskets",
        "title": "Fruit Into Baskets",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Fruit Into Baskets** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Fruit Into Baskets rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "max-consecutive-ones-iii",
        "title": "Max Consecutive Ones III",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Max Consecutive Ones III** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Max Consecutive Ones III rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "subarray-product-less-than-k",
        "title": "Subarray Product Less Than K",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Subarray Product Less Than K** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Subarray Product Less Than K rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "sliding-window-maximum",
        "title": "Sliding Window Maximum",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Sliding Window Maximum** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Sliding Window Maximum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "find-all-anagrams-in-a-string",
        "title": "Find All Anagrams in a String",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Find All Anagrams in a String** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Find All Anagrams in a String."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= s.length <= 10^5",
          "Inputs contain valid characters for the problem.",
          "Return the required value in O(n) or O(n log n) when possible."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Two Pointers",
    "questions": [
      {
        "id": "valid-palindrome",
        "title": "Valid Palindrome",
        "difficulty": "Easy",
        "description": "Given a string `s`, return `true` if it reads the same forward and backward after converting uppercase letters to lowercase and removing all non-alphanumeric characters.",
        "examples": [
          {
            "input": "s = \"A man, a plan, a canal: Panama\"",
            "output": "true",
            "explanation": "amanaplanacanalpanama is a palindrome."
          },
          {
            "input": "s = \"race a car\"",
            "output": "false",
            "explanation": "raceacar is not a palindrome."
          }
        ],
        "constraints": [
          "1 <= s.length <= 2 * 10^5",
          "s consists of printable ASCII characters."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"A man, a plan, a canal: Panama\"",
            "expected": "true"
          },
          {
            "name": "Example 2",
            "input": "s = \"race a car\"",
            "expected": "false"
          }
        ]
      },
      {
        "id": "two-sum-ii",
        "title": "Two Sum II",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Two Sum II** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Two Sum II rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "container-with-most-water",
        "title": "Container With Most Water",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Container With Most Water** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Container With Most Water."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "3sum",
        "title": "3Sum",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **3Sum** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the 3Sum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "4sum",
        "title": "4Sum",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **4Sum** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the 4Sum rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "move-zeroes",
        "title": "Move Zeroes",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Move Zeroes** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Move Zeroes rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "remove-duplicates-from-sorted-array",
        "title": "Remove Duplicates from Sorted Array",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Remove Duplicates from Sorted Array** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Remove Duplicates from Sorted Array rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "squares-of-sorted-array",
        "title": "Squares of Sorted Array",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Squares of Sorted Array** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Squares of Sorted Array rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "trapping-rain-water",
        "title": "Trapping Rain Water",
        "difficulty": "Medium",
        "description": "Given `height`, where each element represents an elevation bar of width 1, compute how much water can be trapped after raining.",
        "examples": [
          {
            "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
            "output": "6",
            "explanation": "Six units of water are trapped."
          },
          {
            "input": "height = [4,2,0,3,2,5]",
            "output": "9",
            "explanation": "Water accumulates between taller bars."
          }
        ],
        "constraints": [
          "1 <= height.length <= 2 * 10^4",
          "0 <= height[i] <= 10^5"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "height = [0,1,0,2,1,0,1,3,2,1,2,1]",
            "expected": "6"
          },
          {
            "name": "Example 2",
            "input": "height = [4,2,0,3,2,5]",
            "expected": "9"
          }
        ]
      },
      {
        "id": "sort-colors",
        "title": "Sort Colors",
        "difficulty": "Medium",
        "description": "Given the input array or sequence described by the function signature, solve the **Sort Colors** challenge and return the required value without modifying data unless the prompt explicitly asks for an in-place update. Consider edge cases such as empty ranges, duplicates, negative values, and single-element inputs.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Sort Colors rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Greedy",
    "questions": [
      {
        "id": "jump-game",
        "title": "Jump Game",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Jump Game**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Jump Game rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "jump-game-ii",
        "title": "Jump Game II",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Jump Game II**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Jump Game II rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "gas-station",
        "title": "Gas Station",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Gas Station**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Gas Station rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "partition-labels",
        "title": "Partition Labels",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Partition Labels**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Partition Labels rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "assign-cookies",
        "title": "Assign Cookies",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Assign Cookies**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Assign Cookies rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "non-overlapping-intervals",
        "title": "Non-overlapping Intervals",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Non-overlapping Intervals**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Non-overlapping Intervals rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "merge-intervals",
        "title": "Merge Intervals",
        "difficulty": "Medium",
        "description": "Given an array of intervals where `intervals[i] = [start, end]`, merge all overlapping intervals and return the non-overlapping intervals that cover all ranges.",
        "examples": [
          {
            "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
            "output": "[[1,6],[8,10],[15,18]]",
            "explanation": "[1,3] and [2,6] overlap."
          },
          {
            "input": "intervals = [[1,4],[4,5]]",
            "output": "[[1,5]]",
            "explanation": "Touching endpoints are merged."
          }
        ],
        "constraints": [
          "1 <= intervals.length <= 10^4",
          "intervals[i].length == 2",
          "0 <= start <= end <= 10^4"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
            "expected": "[[1,6],[8,10],[15,18]]"
          },
          {
            "name": "Example 2",
            "input": "intervals = [[1,4],[4,5]]",
            "expected": "[[1,5]]"
          }
        ]
      },
      {
        "id": "task-scheduler",
        "title": "Task Scheduler",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Task Scheduler**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Task Scheduler rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "candy",
        "title": "Candy",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Candy**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Candy rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "hand-of-straights",
        "title": "Hand of Straights",
        "difficulty": "Medium",
        "description": "Use a greedy strategy to implement **Hand of Straights**. At each step choose the locally useful action that leads to the required global result, and justify edge cases with the examples.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Hand of Straights rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Trie",
    "questions": [
      {
        "id": "implement-trie",
        "title": "Implement Trie",
        "difficulty": "Medium",
        "description": "Use a trie or prefix tree to implement **Implement Trie**. Support the required prefix, word, or bitwise queries efficiently over all input operations.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Implement Trie."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "design-add-and-search-words",
        "title": "Design Add and Search Words",
        "difficulty": "Medium",
        "description": "Use a trie or prefix tree to implement **Design Add and Search Words**. Support the required prefix, word, or bitwise queries efficiently over all input operations.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Design Add and Search Words."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "word-search-ii",
        "title": "Word Search II",
        "difficulty": "Medium",
        "description": "Use a trie or prefix tree to implement **Word Search II**. Support the required prefix, word, or bitwise queries efficiently over all input operations.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Word Search II."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      },
      {
        "id": "maximum-xor-of-two-numbers",
        "title": "Maximum XOR of Two Numbers",
        "difficulty": "Medium",
        "description": "Use a trie or prefix tree to implement **Maximum XOR of Two Numbers**. Support the required prefix, word, or bitwise queries efficiently over all input operations.",
        "examples": [
          {
            "input": "nums = [1,2,3,4]",
            "output": "4",
            "explanation": "Apply the Maximum XOR of Two Numbers rules to the sample input."
          },
          {
            "input": "nums = [1]",
            "output": "0",
            "explanation": "Handle the smallest valid input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "nums = [1,2,3,4]",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "nums = [1]",
            "expected": "0"
          }
        ]
      },
      {
        "id": "replace-words",
        "title": "Replace Words",
        "difficulty": "Medium",
        "description": "Use a trie or prefix tree to implement **Replace Words**. Support the required prefix, word, or bitwise queries efficiently over all input operations.",
        "examples": [
          {
            "input": "s = \"abcabcbb\"",
            "output": "4",
            "explanation": "Evaluate the string according to Replace Words."
          },
          {
            "input": "s = \"\"",
            "output": "0",
            "explanation": "Handle the smallest valid string input."
          }
        ],
        "constraints": [
          "1 <= input size <= 10^5",
          "-10^9 <= values <= 10^9",
          "Return the result required by the function signature."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "s = \"abcabcbb\"",
            "expected": "4"
          },
          {
            "name": "Example 2",
            "input": "s = \"\"",
            "expected": "0"
          }
        ]
      }
    ]
  },
  {
    "category": "Union Find (DSU)",
    "questions": [
      {
        "id": "number-of-provinces",
        "title": "Number of Provinces",
        "difficulty": "Medium",
        "description": "There are `n` cities. Some cities are connected directly, and connected cities belong to the same province. You are given an `n x n` matrix `isConnected` where `isConnected[i][j] = 1` means city `i` and city `j` are directly connected. Return the total number of provinces.",
        "examples": [
          {
            "input": "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
            "output": "2",
            "explanation": "Cities 0 and 1 form one province, and city 2 forms another."
          },
          {
            "input": "isConnected = [[1,0,0],[0,1,0],[0,0,1]]",
            "output": "3",
            "explanation": "No city is connected to another city."
          }
        ],
        "constraints": [
          "1 <= n <= 200",
          "n == isConnected.length",
          "n == isConnected[i].length",
          "isConnected[i][j] is 0 or 1",
          "isConnected[i][i] == 1",
          "isConnected[i][j] == isConnected[j][i]"
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "isConnected = [[1,1,0],[1,1,0],[0,0,1]]",
            "expected": "2"
          },
          {
            "name": "Example 2",
            "input": "isConnected = [[1,0,0],[0,1,0],[0,0,1]]",
            "expected": "3"
          }
        ]
      },
      {
        "id": "redundant-connection",
        "title": "Redundant Connection",
        "difficulty": "Medium",
        "description": "Use disjoint-set union or graph traversal to implement **Redundant Connection**. Group connected items, merge components when relationships appear, and return the requested component-level result.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Redundant Connection."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "accounts-merge",
        "title": "Accounts Merge",
        "difficulty": "Medium",
        "description": "Use disjoint-set union or graph traversal to implement **Accounts Merge**. Group connected items, merge components when relationships appear, and return the requested component-level result.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Accounts Merge."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "graph-valid-tree",
        "title": "Graph Valid Tree",
        "difficulty": "Medium",
        "description": "Use disjoint-set union or graph traversal to implement **Graph Valid Tree**. Group connected items, merge components when relationships appear, and return the requested component-level result.",
        "examples": [
          {
            "input": "root = [3,9,20,null,null,15,7]",
            "output": "3",
            "explanation": "Apply the Graph Valid Tree rules to the sample tree."
          },
          {
            "input": "root = []",
            "output": "0",
            "explanation": "An empty tree should be handled safely."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "root = [3,9,20,null,null,15,7]",
            "expected": "3"
          },
          {
            "name": "Example 2",
            "input": "root = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "kruskal-mst",
        "title": "Kruskal MST",
        "difficulty": "Medium",
        "description": "Use disjoint-set union or graph traversal to implement **Kruskal MST**. Group connected items, merge components when relationships appear, and return the requested component-level result.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Kruskal MST."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      },
      {
        "id": "number-of-connected-components",
        "title": "Number of Connected Components",
        "difficulty": "Medium",
        "description": "Use disjoint-set union or graph traversal to implement **Number of Connected Components**. Group connected items, merge components when relationships appear, and return the requested component-level result.",
        "examples": [
          {
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "output": "1",
            "explanation": "Traverse or merge graph nodes according to Number of Connected Components."
          },
          {
            "input": "n = 1, edges = []",
            "output": "0",
            "explanation": "A single node graph should be handled."
          }
        ],
        "constraints": [
          "1 <= n <= 10^5",
          "0 <= edges.length <= 2 * 10^5",
          "Graph inputs are valid for the selected problem."
        ],
        "testCases": [
          {
            "name": "Example 1",
            "input": "n = 4, edges = [[0,1],[1,2]]",
            "expected": "1"
          },
          {
            "name": "Example 2",
            "input": "n = 1, edges = []",
            "expected": "0"
          }
        ]
      }
    ]
  }
];

export const LANGUAGES = [
  { id: 'nodejs-20.17.0', codeId: 'javascript', name: 'JavaScript' },
  { id: 'cpython-3.14.0', codeId: 'python', name: 'Python' },
  { id: 'gcc-13.2.0', codeId: 'c++', name: 'C++' },
  { id: 'openjdk-jdk-22+36', codeId: 'java', name: 'Java' }
];

export function toCamelCase(str) {
  return str.split('-').map((w, i) => i === 0 ? w : w[0].toUpperCase() + w.slice(1)).join('');
}

export function getLanguageBoilerplate(languageId, questionId) {
  const funcName = questionId ? toCamelCase(questionId) : 'solve';
  
  let q = null;
  if (questionId) {
    for (const cat of QUESTION_BANK) {
      q = cat.questions.find(x => x.id === questionId);
      if (q) break;
    }
  }

  let cppParams = "";
  let javaParams = "";
  let jsParams = "";
  let pythonParams = "";
  let cppReturnType = "int";
  let javaReturnType = "int";
  let defaultReturn = "return 0;";

  if (q && q.testCases && q.testCases.length > 0) {
    const tc = q.testCases[0];
    
    // Parse arguments from input string (e.g. "nums = [2,7,11,15], target = 9")
    let inputParts = tc.input.split(/, (?=[a-zA-Z0-9_]+ =)/);
    let cParamsArr = [];
    let jParamsArr = [];
    let pParamsArr = [];
    
    inputParts.forEach(p => {
      let splitIdx = p.indexOf(' = ');
      if (splitIdx !== -1) {
        let name = p.substring(0, splitIdx);
        let val = p.substring(splitIdx + 3);
        pParamsArr.push(name);
        
        if (val.startsWith('"')) {
          cParamsArr.push(`string ${name}`);
          jParamsArr.push(`String ${name}`);
        } else if (val.startsWith('[')) {
          if (val.includes('"')) {
            cParamsArr.push(`vector<string>& ${name}`);
            jParamsArr.push(`String[] ${name}`);
          } else {
            cParamsArr.push(`vector<int>& ${name}`);
            jParamsArr.push(`int[] ${name}`);
          }
        } else if (val === 'true' || val === 'false') {
          cParamsArr.push(`bool ${name}`);
          jParamsArr.push(`boolean ${name}`);
        } else {
          cParamsArr.push(`int ${name}`);
          jParamsArr.push(`int ${name}`);
        }
      }
    });

    cppParams = cParamsArr.join(', ');
    javaParams = jParamsArr.join(', ');
    jsParams = pParamsArr.join(', ');
    pythonParams = pParamsArr.length > 0 ? ', ' + pParamsArr.join(', ') : '';

    // Deduce return type from expected
    if (tc.expected.startsWith('"')) {
      cppReturnType = "string";
      javaReturnType = "String";
      defaultReturn = `return "";`;
    } else if (tc.expected.startsWith('[')) {
      if (tc.expected.includes('"')) {
        cppReturnType = "vector<string>";
        javaReturnType = "String[]";
        defaultReturn = `return {};`; 
      } else {
        cppReturnType = "vector<int>";
        javaReturnType = "int[]";
        defaultReturn = `return {};`; 
      }
    } else if (tc.expected === 'true' || tc.expected === 'false') {
      cppReturnType = "bool";
      javaReturnType = "boolean";
      defaultReturn = `return false;`;
    } else {
      cppReturnType = "int";
      javaReturnType = "int";
      defaultReturn = `return 0;`;
    }
  }

  if (languageId === 'python') {
    return `class Solution:\n    def ${funcName}(self${pythonParams}):\n        # Write your code here\n        pass\n`;
  }
  
  if (languageId === 'java') {
    let jRet = defaultReturn;
    if (javaReturnType === "int[]") jRet = "return new int[]{};";
    else if (javaReturnType === "String[]") jRet = "return new String[]{};";
    return `class Solution {\n    public ${javaReturnType} ${funcName}(${javaParams}) {\n        // Write your code here\n        ${jRet}\n    }\n}\n`;
  }

  if (languageId === 'c++') {
    return `#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    ${cppReturnType} ${funcName}(${cppParams}) {\n        // Write your code here\n        ${defaultReturn}\n    }\n};\n`;
  }

  // Default to JavaScript
  return `/**\n * Solution function\n */\nvar ${funcName} = function(${jsParams}) {\n    // Write your code here\n    ${defaultReturn}\n};\n`;
}

export function getLanguageTestRunner(languageId, questionId) {
  const funcName = questionId ? toCamelCase(questionId) : 'solve';
  
  let q = null;
  if (questionId) {
    for (const cat of QUESTION_BANK) {
      q = cat.questions.find(x => x.id === questionId);
      if (q) break;
    }
  }

  if (languageId === 'python') {
    if (!q || !q.testCases) {
      return `\n# --- Test Environment ---\nprint("Ready for execution. Implicit test runner not fully configured for this problem yet.")\n`;
    }
    let runner = `\n# --- Test Environment ---\nprint("Running automatically injected test cases...")\nsol = Solution()\npassed = 0\n`;
    q.testCases.forEach((tc) => {
      let assignments = tc.input.split(', ').join('\n    ');
      let argsMatch = tc.input.match(/([a-zA-Z0-9_]+) =/g);
      let args = argsMatch ? argsMatch.map(m => m.replace(' =', '')).join(', ') : '';
      runner += `
try:
    ${assignments}
    res = sol.${funcName}(${args})
    expected = ${tc.expected}
    if str(res).replace(" ", "") == str(expected).replace(" ", "") or res == expected:
        print("✅ ${tc.name} Passed")
        passed += 1
    else:
        print(f"❌ ${tc.name} Failed: Expected {expected} but got {res}")
except Exception as e:
    print(f"❌ ${tc.name} Error: {str(e)}")
`;
    });
    runner += `print(f"\\nResult: {passed}/${q.testCases.length} Test Cases Passed.")\n`;
    return runner;
  }
  
  if (languageId === 'java') {
    if (!q || !q.testCases) {
      return `\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Ready for execution. Implicit test runner not fully configured.");\n    }\n}\n`;
    }
    let runner = `\npublic class Main {\n    public static void main(String[] args) {\n        Solution sol = new Solution();\n        int passed = 0;\n        System.out.println("Running automatically injected test cases...");\n`;
    q.testCases.forEach((tc, i) => {
      let inputParts = tc.input.split(/, (?=[a-zA-Z0-9_]+ =)/);
      let decls = "";
      let args = [];
      inputParts.forEach(p => {
        let splitIdx = p.indexOf(' = ');
        let name = p.substring(0, splitIdx);
        let val = p.substring(splitIdx + 3);
        args.push(name);
        if (val.startsWith('"')) decls += `String ${name} = ${val};\n        `;
        else if (val.startsWith('[')) {
          if (val.includes('"')) decls += `String[] ${name} = new String[]{${val.slice(1,-1)}};\n        `;
          else decls += `int[] ${name} = new int[]{${val.slice(1,-1)}};\n        `;
        }
        else if (val === 'true' || val === 'false') decls += `boolean ${name} = ${val};\n        `;
        else decls += `int ${name} = ${val};\n        `;
      });
      
      let expDecls = "";
      if (tc.expected.startsWith('"')) expDecls = `String expected_${i} = ${tc.expected};`;
      else if (tc.expected.startsWith('[')) {
        if (tc.expected.includes('"')) expDecls = `String[] expected_${i} = new String[]{${tc.expected.slice(1,-1)}};`;
        else expDecls = `int[] expected_${i} = new int[]{${tc.expected.slice(1,-1)}};`;
      } else if (tc.expected === 'true' || tc.expected === 'false') {
        expDecls = `boolean expected_${i} = ${tc.expected};`;
      } else {
        expDecls = `int expected_${i} = ${tc.expected};`;
      }

      let isMatchLogic = "";
      if (tc.expected.startsWith('[')) {
        isMatchLogic = `boolean isMatch_${i} = Arrays.equals(res_${i}, expected_${i});`;
      } else {
        isMatchLogic = `boolean isMatch_${i} = Objects.equals(res_${i}, expected_${i});`;
      }

      runner += `
        {
        ${decls}
        ${expDecls}
        var res_${i} = sol.${funcName}(${args.join(', ')});
        ${isMatchLogic}
        if (isMatch_${i}) {
            System.out.println("✅ ${tc.name} Passed");
            passed++;
        } else {
            System.out.println("❌ ${tc.name} Failed");
        }
        }
`;
    });
    runner += `        System.out.println("\\nResult: " + passed + "/${q.testCases.length} Test Cases Passed.");\n    }\n}\n`;
    return runner;
  }

  if (languageId === 'c++') {
    if (!q || !q.testCases) {
      return `\nint main() {\n    cout << "Ready for execution. Implicit test runner not fully configured." << endl;\n    return 0;\n}\n`;
    }
    let runner = `\n#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    Solution sol;\n    int passed = 0;\n    cout << "Running automatically injected test cases..." << endl;\n`;
    q.testCases.forEach((tc, i) => {
      let inputParts = tc.input.split(/, (?=[a-zA-Z0-9_]+ =)/);
      let decls = "";
      let args = [];
      inputParts.forEach(p => {
        let splitIdx = p.indexOf(' = ');
        let name = p.substring(0, splitIdx);
        let val = p.substring(splitIdx + 3);
        args.push(name);
        if (val.startsWith('"')) decls += `string ${name} = ${val};\n    `;
        else if (val.startsWith('[')) {
          if (val.includes('"')) decls += `vector<string> ${name} = {${val.slice(1,-1)}};\n    `;
          else decls += `vector<int> ${name} = {${val.slice(1,-1)}};\n    `;
        }
        else if (val === 'true' || val === 'false') decls += `bool ${name} = ${val};\n    `;
        else decls += `int ${name} = ${val};\n    `;
      });
      
      let expDecls = "";
      if (tc.expected.startsWith('"')) expDecls = `string expected_${i} = ${tc.expected};`;
      else if (tc.expected.startsWith('[')) {
        if (tc.expected.includes('"')) expDecls = `vector<string> expected_${i} = {${tc.expected.slice(1,-1)}};`;
        else expDecls = `vector<int> expected_${i} = {${tc.expected.slice(1,-1)}};`;
      } else if (tc.expected === 'true' || tc.expected === 'false') {
        expDecls = `bool expected_${i} = ${tc.expected};`;
      } else {
        expDecls = `int expected_${i} = ${tc.expected};`;
      }

      runner += `
    {
    ${decls}
    ${expDecls}
    auto res_${i} = sol.${funcName}(${args.join(', ')});
    if (res_${i} == expected_${i}) {
        cout << "✅ ${tc.name} Passed" << endl;
        passed++;
    } else {
        cout << "❌ ${tc.name} Failed" << endl;
    }
    }
`;
    });
    runner += `    cout << "\\nResult: " << passed << "/${q.testCases.length} Test Cases Passed." << endl;\n    return 0;\n}\n`;
    return runner;
  }

  // Default to JavaScript
  if (!q || !q.testCases) {
    return `\n// --- Test Cases ---\nconsole.log("Ready for execution. Implicit test runner not fully configured.");\n`;
  }
  let runner = `\n// --- Test Cases ---\nconsole.log("Running automatically injected test cases...");\nlet passed = 0;\n`;
  q.testCases.forEach((tc) => {
    let declarations = tc.input.replace(/(^|, )([a-zA-Z0-9_]+) =/g, '$1const $2 =');
    let argsMatch = tc.input.match(/([a-zA-Z0-9_]+) =/g);
    let args = argsMatch ? argsMatch.map(m => m.replace(' =', '')).join(', ') : '';
    runner += `
try {
  ${declarations};
  const res = ${funcName}(${args});
  const expected = ${tc.expected};
  if (JSON.stringify(res) === JSON.stringify(expected)) {
    console.log("✅ ${tc.name} Passed");
    passed++;
  } else {
    console.log("❌ ${tc.name} Failed: Expected " + JSON.stringify(expected) + " but got " + JSON.stringify(res));
  }
} catch(e) {
  console.log("❌ ${tc.name} Error: " + e.message);
}
`;
  });
  runner += `console.log("\\nResult: " + passed + "/${q.testCases.length} Test Cases Passed.");\n`;
  return runner;
}
