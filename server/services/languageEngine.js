const languages = {
  javascript: {
    name: "JavaScript",
    extension: ".js",
    starterCode: `function solve(input) {

  // Write your solution here

}

console.log(solve(input));`,
  },

  python: {
    name: "Python",
    extension: ".py",
    starterCode: `def solve(input):

    # Write your solution here

    return

print(solve(input))`,
  },

  java: {
    name: "Java",
    extension: ".java",
    starterCode: `public class Main {

    public static void main(String[] args) {

        // Write your solution here

    }

}`,
  },

  cpp: {
    name: "C++",
    extension: ".cpp",
    starterCode: `#include <bits/stdc++.h>

using namespace std;

int main() {

    // Write your solution here

    return 0;

}`,
  },

  c: {
    name: "C",
    extension: ".c",
    starterCode: `#include <stdio.h>

int main() {

    // Write your solution here

    return 0;

}`,
  },

  typescript: {
    name: "TypeScript",
    extension: ".ts",
    starterCode: `function solve(input:any){

    // Write your solution here

}

console.log(solve(input));`,
  },

  go: {
    name: "Go",
    extension: ".go",
    starterCode: `package main

import "fmt"

func main(){

    // Write your solution here

    fmt.Println()

}`,
  },

  rust: {
    name: "Rust",
    extension: ".rs",
    starterCode: `fn main() {

    // Write your solution here

}`,
  },
};

function getLanguage(language = "javascript") {
  const key = language.toLowerCase();

  return (
    languages[key] ||
    languages.javascript
  );
}

module.exports = {
  getLanguage,
  languages,
};