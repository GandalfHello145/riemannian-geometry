'use strict';
// Standard article source, independent of the web reader once downloaded.
const articleHead=String.raw`\documentclass[11pt,a4paper]{article}
\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage{lmodern}
\usepackage[margin=24mm,headheight=14pt]{geometry}
\usepackage{amsmath,amssymb,mathtools,tikz-cd}
\newcommand{\R}{\mathbb{R}}
\newcommand{\ip}[2]{\langle #1,#2\rangle}
\newcommand{\pa}{\partial}
\newcommand{\X}{\mathcal{X}}
\newcommand{\Lie}{\mathcal{L}}
\newcommand{\id}{\operatorname{id}}
\newcommand{\Ric}{\operatorname{Ric}}
\newcommand{\tr}{\operatorname{tr}}
\newcommand{\Tr}{\operatorname{Tr}}
\setlength{\parindent}{0pt}
\setlength{\parskip}{.33em plus .08em minus .05em}
\setlength{\emergencystretch}{2em}
\setlength{\abovedisplayskip}{.55em plus .15em minus .15em}
\setlength{\belowdisplayskip}{.55em plus .15em minus .15em}
\clubpenalty=10000
\widowpenalty=10000
\raggedbottom
\pagestyle{myheadings}
\begin{document}
`;
function texText(text){
 return text.split('$').map((s,i)=>i%2?'$'+s+'$':s.replace(/([&%#_{}])/g,'\\$1').replace(/’/g,"'").replace(/′/g,"$^\\prime$").replace(/–/g,'--').replace(/—/g,'---')).join('');
}
function texHeading(label,title){
 return articleHead+String.raw`\markright{\small\textsc{Riemannian Geometry}\enspace / \enspace ${texText(label)}}
\begin{center}
  \textsc{${texText(label)}}\\[.6em]
  {\LARGE ${texText(title)}}
\end{center}
`
}
function articleSource(doc){
 let text=texHeading(doc.variant?'Variant '+doc.number:'Homework '+doc.id,doc.title);
 // Slightly tighter leading on the articles whose final lines would be orphaned.
 if(['I.10','I.5','I.7′','III.2','III.3′','III.4'].includes(doc.number)){
    text=text.replace('margin=24mm','margin=22mm').replace('.33em plus','.21em plus').replace('begin{document}',String.raw`begin{document}
\setlength{\abovedisplayskip}{5pt}
\setlength{\belowdisplayskip}{5pt}
\setlength{\belowdisplayshortskip}{3pt}`);
 }
 if(doc.number==='III.4′')text=text.replace('[11pt,a4paper]','[10pt,a4paper]');
 text+=String.raw`\textbf{Problem.} ${problemText(doc.body,texText,eq=>'\n\\[\n'+eq+'\n\\]\n')}
\medskip
\par\textit{Solution.}
`;
 for(const [i,[heading,...parts]] of doc.steps.entries()){
  text+='\n\\subsection*{'+(i+1)+'. '+texText(heading)+'}\n';
  for(const s of parts){
   text+=(s.startsWith('$$')?'\\begin{equation}\n'+s.slice(2,-2)+'\n\\end{equation}':texText(s))+'\n\n'
  }
  if(doc.figure&&doc.at===i){
   text+=String.raw`\begin{center}
\begin{minipage}{0.94\linewidth}
\[
${latexDiagram(doc.figure.arrows)}
\]
\small\textbf{Diagram ${texText(doc.number)}.} ${texText(doc.figure.caption)}
\end{minipage}
\end{center}
`
  }
 }
 return text.trimEnd().replace(/\n\n\\begin\{equation\}/g,'\n\\begin{equation}')+String.raw`

\par\smallskip\noindent\(\square\)\enspace\textit{At the board.} ${texText(doc.check)}
\end{document}
`
}
function diagramSource(id){
 const d=diagrams[id];
 return texHeading('Diagram '+id,d.name)+String.raw`${texText(d.prompt)}
\[
${latexDiagram(d.arrows)}
\]
\textit{Compare the paths.}
\[
${d.eq}
\]
${texText(d.answer)}
\end{document}
`
}
function saveSource(name,content){
 const blob=new Blob([content],{type:'application/x-tex;charset=utf-8'});
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');
 a.href=url;a.download=name+'.tex';
 document.body.appendChild(a);a.click();a.remove();
 window.setTimeout(()=>URL.revokeObjectURL(url),4000)
}
function saveArticle(doc){
 saveSource('Riemannian_Geometry_'+doc.id.replace('.','_')+(doc.variant?'_variant':''),articleSource(doc))
}
function saveDiagram(id){
 saveSource('Diagram_'+id,diagramSource(id))
}
