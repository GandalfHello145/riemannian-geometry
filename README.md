# Riemannian Geometry

[Open the study site](https://gandalfhello145.github.io/riemannian-geometry/) · [Course map](https://gandalfhello145.github.io/riemannian-geometry/#map) · [Practice](https://gandalfhello145.github.io/riemannian-geometry/#quiz) · [Study plan](https://gandalfhello145.github.io/riemannian-geometry/#plan)

An interactive companion for written and oral examinations. The first page takes a point in a parameter disk to its image on the upper hemisphere. Drag the point or focus the disk and use the arrow keys.

[Download the offline edition](https://github.com/GandalfHello145/riemannian-geometry/raw/refs/heads/main/offline.zip). Unzip the file and open `Riemannian_Geometry.html` in your browser. The diagrams, fonts and exercises work without internet access. Progress is stored separately for the offline copy and the live site.

## Study routes

- **Study** follows the 33 topics in order. Each has a definition or theorem, an everyday analogy, a labelled diagram, a worked example with individual steps and a full derivation, an oral prompt, a takeaway and three questions.
- **Course map** links mathematical statements to the lessons. Select a blue exercise number to go to a homework problem.
- **[Diagram practice](https://gandalfhello145.github.io/riemannian-geometry/#diagrams/A3)** covers all 33 topics. Name the missing arrows, reveal the labels, then compare the paths. C4 asks when the triangle fails to commute.
- **Practice** has 99 questions, including the 33-question definition round. Choose an argument in the proof round, then inspect the explanation for each option. Open the full proof or calculation to see the intermediate steps. Use 1, 2 or 3 for the visible choices.
- **Homework** covers three problem sets with 28 condensed problems, hints, diagrams and both short and full solutions. Open [a problem about the Lie bracket](https://gandalfhello145.github.io/riemannian-geometry/#hw/I.6) or [a complete solution about small circles](https://gandalfhello145.github.io/riemannian-geometry/#hw/III.7/exam). Reveal one step at a time, expand all or print an individual solution.
- **Study plan** organizes a first pass over two days and a Friday review. A topic counts when the most recent answer in each category is correct.

Use the slash key to search. Bookmarks, the current practice session and results live in this browser’s local storage. There is no remote database or analytics.

## Run or publish

Open index.html in a modern browser or serve this directory as a static site. There is no build step. The GitHub Pages workflow publishes the web files from the main branch. Direct links use fragment routes such as #topic/A3, #map, #quiz, #hw/III.7 and #plan.

To refresh the offline edition after editing, run `python3 offline.py` and commit the new `offline.zip`. Only the Python standard library is needed.

## Editorial conventions

The course uses parametrizations into the manifold. Sign conventions, the order in the Jacobi equation and the normalization of Ricci curvature follow M. P. do Carmo, *Riemannian Geometry*, Chapters 0–5 and 7. The trace used for the Einstein condition in Homework III.5 is distinguished in G3.

Course references include the lecture notes on manifolds, vector fields, Frobenius, differential forms, metrics, connections and the annotated Week 4 notes. Homework numbering follows the three sheets by Martin Hallnäs and Genkai Zhang. The problems are condensed for practice. The examples, hints and proofs are independent study material.

## Files

- topics.js, homework.js and questions.js contain the mathematics. In the question data the first option is correct. The interface shuffles the options and preserves the matching explanations.
- diagrams.js contains the path comparisons. The board files supply the written examples, calculations.js and proofs.js expand the two question types and exam1.js through exam3.js contain the homework derivations.
- exam.js and exam.css implement the diagram drills, proof steps and print controls.
- reader.js and reader.css implement the article layout, routing, search, quizzes and progress.
- map.js, figures.js, saddle.js, lengths.js, great.js and circles.js draw the interactive figures.
- The mathematical typesetting and fonts are bundled. Third-party notices are in NOTICES.txt.

