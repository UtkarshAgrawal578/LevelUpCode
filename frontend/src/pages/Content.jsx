import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Cpu, GitBranch, Sparkles, ArrowRight, BookOpen, Layers3 } from 'lucide-react';

// --- ALL 5 MODULES ---
const CURRICULUM_DATA = [
  {
    id: 1,
    title: 'Introduction to JavaScript',
    theme: 'pink',
    ambientBg: 'bg-rose-950/10',
    activeSidebar: 'bg-rose-500/10 border-rose-500 text-rose-300',
    inactiveSidebar: 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border-transparent',
    iconColor: 'text-rose-400',
    gradientText: 'from-pink-400 to-rose-400',
    icon: <Cpu size={24} />,
    content: (
      <div className="space-y-10 text-slate-300 font-light text-lg leading-relaxed max-w-4xl">
        <section>
          <h4 className="font-['Syne'] text-rose-300 text-2xl font-bold mb-4">Role in Web Development</h4>
          <p>JavaScript is the behavior layer of the web. While HTML provides structure and CSS provides styling, JavaScript allows you to build interactive, dynamic applications. It runs directly in the user's browser, enabling everything from simple form validation to complex single-page applications.</p>
        </section>

        <section className="bg-rose-950/20 p-8 rounded-2xl border border-rose-500/20 shadow-inner">
          <h4 className="font-['Syne'] text-rose-300 text-2xl font-bold mb-4">The History & Origins</h4>
          <ul className="space-y-4 list-disc list-outside ml-5 text-slate-300 text-base">
            <li>In the early 1990s, web pages were entirely static, meaning simple tasks like form validation required a slow round-trip to the server.</li>
            <li>Netscape wanted to make the web "alive" so it could respond instantly inside the page without a server delay.</li>
            <li>In May 1995, Brendan Eich was hired by Netscape and created the prototype for this new language in just 10 days.</li>
            <li>It was designed as a lightweight, forgiving "glue language" for web designers to handle small interactions, unlike Java which was heavy, required plugins, and ran in a sealed box.</li>
            <li>The name "JavaScript" was strictly a marketing tactic to benefit from Java's immense popularity at the time; they are completely unrelated languages.</li>
            <li>C++ wasn't used for the browser because it was inherently unsafe (allowing direct memory and file system access), too heavy to run, and the average PC in 1995 only had 4 to 8 MB of RAM.</li>
            <li>JavaScript ultimately won the browser war because it was woven directly into the page and ran instantly without needing heavy installations.</li>
            <li>Java applets were officially removed from browsers around 2015-2017 due to massive security holes, solidifying JavaScript as the foundational language of the modern web.</li>
          </ul>
        </section>

        <section>
          <h4 className="font-['Syne'] text-rose-300 text-2xl font-bold mb-4">State of JavaScript in 2026</h4>
          <p>The language has matured significantly. Modern JavaScript (ES2026) emphasizes type safety, functional programming patterns, and edge-computing execution. With native support for advanced async operations and AI-driven APIs built directly into modern browsers, JS is faster and more capable than ever.</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <div className="bg-slate-800/50 p-6 rounded-xl border border-rose-500/20 shadow-lg">
            <h4 className="font-['Syne'] text-white text-xl font-bold mb-2">JavaScript Engine</h4>
            <p className="text-base text-slate-400">The program that executes JS code. It parses, compiles (via JIT compilation), and executes the script. The most famous is Google's V8 engine.</p>
          </div>
          <div className="bg-slate-800/50 p-6 rounded-xl border border-rose-500/20 shadow-lg">
            <h4 className="font-['Syne'] text-white text-xl font-bold mb-2">JavaScript Runtime</h4>
            <p className="text-base text-slate-400">The environment that provides the engine with objects and APIs to interact with the outside world (e.g., the Browser's DOM APIs or Node.js).</p>
          </div>
        </div>

        <section className="pt-4">
          <h4 className="font-['Syne'] text-rose-300 text-2xl font-bold mb-4 flex items-center gap-3">
            <Sparkles size={26} className="text-rose-400" /> How Code Executes
          </h4>
          <p>JavaScript is single-threaded and synchronous by default. It executes within an <strong>Execution Context</strong>. When code runs, the engine creates a Global Execution Context, sets up memory space for variables, and then executes the code line-by-line.</p>
        </section>
      </div>
    )
  },
  {
    id: 2,
    title: 'JavaScript Fundamentals',
    theme: 'emerald',
    ambientBg: 'bg-emerald-950/10',
    activeSidebar: 'bg-emerald-500/10 border-emerald-500 text-emerald-300',
    inactiveSidebar: 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border-transparent',
    iconColor: 'text-emerald-400',
    gradientText: 'from-emerald-400 to-teal-400',
    icon: <Code2 size={24} />,
    content: (
      <div className="space-y-10 text-slate-300 font-light text-lg leading-relaxed max-w-4xl">
        <section>
          <h4 className="font-['Syne'] text-emerald-300 text-2xl font-bold mb-4">Under the Hood: Execution & Engines</h4>
          <p className="mb-4">Unlike C++, which requires a compiler to translate code into an OS-specific executable binary (.exe) before the CPU can run it, JavaScript is executed on the fly.</p>
          <ul className="space-y-2 list-disc list-outside ml-5 text-slate-300 text-base mb-6">
            <li>JavaScript code is processed by engines like Google's V8, which directly converts it into Machine Code for the CPU using Just-In-Time (JIT) compilation.</li>
            <li>The V8 Engine pipeline involves a Parser creating an Abstract Syntax Tree (AST), the Ignition interpreter generating Bytecode, and the TurboFan JIT Compiler optimizing hot code into Machine Code.</li>
            <li>Node.js is a runtime environment built on the V8 engine that allows JavaScript to run outside the browser, giving it backend capabilities like file system access.</li>
          </ul>

          <div className="bg-slate-900 p-6 rounded-xl font-['JetBrains_Mono'] text-sm md:text-base border border-emerald-500/20 shadow-inner overflow-x-auto">
            <span className="text-slate-500 italic">// C++ Execution Flow</span><br/>
            <span className="text-teal-400">main.cpp</span> <span className="text-slate-400">→</span> <span className="text-emerald-300">Compiler (g++)</span> <span className="text-slate-400">→</span> <span className="text-teal-400">Machine Code (.exe)</span> <span className="text-slate-400">→</span> <span className="text-emerald-300">CPU</span><br/><br/>
            
            <span className="text-slate-500 italic">// JavaScript Execution Flow</span><br/>
            <span className="text-amber-300">script.js</span> <span className="text-slate-400">→</span> <span className="text-emerald-400">V8 Engine</span> <span className="text-slate-400">→</span> <span className="text-amber-300">Machine Code</span> <span className="text-slate-400">→</span> <span className="text-emerald-400">CPU</span>
          </div>
        </section>

        <section>
          <h4 className="font-['Syne'] text-emerald-300 text-2xl font-bold mb-4">Variables: var, let, const</h4>
          <ul className="space-y-4 text-slate-300">
            <li className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-800/40 p-5 rounded-lg border border-white/5">
              <code className="text-emerald-900 font-bold bg-emerald-400 px-3 py-1.5 rounded-md text-sm w-max">var</code> 
              <span className="text-base">Function-scoped, hoisted with an <code className="text-emerald-300">undefined</code> value, and allows redeclaration without errors. It should be avoided in modern JS.</span>
            </li>
            <li className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-800/40 p-5 rounded-lg border border-white/5">
              <code className="text-teal-900 font-bold bg-teal-400 px-3 py-1.5 rounded-md text-sm w-max">let</code> 
              <span className="text-base">Block-scoped and reassignable. It is hoisted but sits in a Temporal Dead Zone (TDZ) and throws a ReferenceError if accessed before initialization.</span>
            </li>
            <li className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-800/40 p-5 rounded-lg border border-white/5">
              <code className="text-emerald-950 font-bold bg-emerald-200 px-3 py-1.5 rounded-md text-sm w-max">const</code> 
              <span className="text-base">The default choice. Block-scoped and strictly cannot be reassigned. However, if the value is an object, its internal properties <strong>can</strong> still be modified.</span>
            </li>
          </ul>
        </section>

        <section>
          <h4 className="font-['Syne'] text-emerald-300 text-2xl font-bold mb-4">Data Types & Memory Management</h4>
          <p className="mb-4">JavaScript has 7 Primitive types and 1 Object type. JavaScript handles memory management automatically via a Garbage Collector.</p>

          <div className="bg-slate-800/60 p-8 rounded-xl border border-emerald-500/30 relative overflow-hidden shadow-lg mt-8 mb-8">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div>
                <strong className="text-emerald-400 block mb-2 text-xl font-['Syne']">Primitives (The Stack)</strong>
                <p className="text-slate-400 text-base mb-3">Includes <code className="text-emerald-200">string, number, boolean, undefined, null, bigint, symbol</code>.</p>
                <ul className="text-sm text-slate-300 list-disc ml-5 space-y-1">
                  <li>Stored directly by value in the Stack.</li>
                  <li>They are entirely immutable.</li>
                  <li><strong>Bug Alert:</strong> <code className="text-emerald-300">typeof null === "object"</code> is a famous, unfixable JavaScript bug; null is actually a primitive.</li>
                </ul>
              </div>
              
              <div>
                <strong className="text-emerald-400 block mb-2 text-xl font-['Syne']">Objects (The Heap)</strong>
                <p className="text-slate-400 text-base mb-3">Includes <code className="text-emerald-200">Object, Array, Function, Date</code>.</p>
                <ul className="text-sm text-slate-300 list-disc ml-5 space-y-1">
                  <li>Stored by reference (pointer) in the Heap.</li>
                  <li>They are mutable.</li>
                  <li>Assigning an object to a new variable only copies the reference, not the actual object.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-slate-900 p-6 rounded-xl font-['JetBrains_Mono'] text-sm border border-emerald-500/20 shadow-inner overflow-x-auto">
            <span className="text-slate-500 italic">// Pass by Value (Primitives)</span><br/>
            <span className="text-purple-400">let</span> <span className="text-slate-300">a = </span><span className="text-amber-400">10</span><span className="text-slate-300">;</span><br/>
            <span className="text-purple-400">let</span> <span className="text-slate-300">b = a; </span><span className="text-slate-500 italic">// Value 10 is copied</span><br/>
            <span className="text-slate-300">b = </span><span className="text-amber-400">20</span><span className="text-slate-300">; </span><span className="text-slate-500 italic">// 'a' remains 10</span><br/><br/>

            <span className="text-slate-500 italic">// Pass by Reference (Objects)</span><br/>
            <span className="text-purple-400">let</span> <span className="text-slate-300">obj1 = {"{"} value: </span><span className="text-amber-400">10</span> <span className="text-slate-300">{"}"};</span><br/>
            <span className="text-purple-400">let</span> <span className="text-slate-300">obj2 = obj1; </span><span className="text-slate-500 italic">// Only the reference is copied!</span><br/>
            <span className="text-slate-300">obj2.value = </span><span className="text-amber-400">20</span><span className="text-slate-300">; </span><span className="text-slate-500 italic">// obj1.value is ALSO now 20</span>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 3,
    title: 'Operators & Type Coercion',
    theme: 'blue',
    ambientBg: 'bg-blue-950/10',
    activeSidebar: 'bg-blue-500/10 border-blue-500 text-blue-300',
    inactiveSidebar: 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border-transparent',
    iconColor: 'text-blue-400',
    gradientText: 'from-blue-400 to-indigo-400',
    icon: <GitBranch size={24} />,
    content: (
      <div className="space-y-10 text-slate-300 font-light text-lg leading-relaxed max-w-4xl">
        <section>
          <h4 className="font-['Syne'] text-blue-300 text-2xl font-bold mb-4">Operators in JavaScript</h4>
          <p className="mb-6 text-slate-300">
            Operators are symbols used to perform operations on operands (values and variables). JavaScript includes several categories of operators to manipulate data, perform math, and evaluate logic.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* 1. Arithmetic & Assignment */}
            <div className="bg-slate-800/50 p-6 rounded-xl border border-blue-500/20 shadow-lg flex flex-col">
              <h4 className="font-['Syne'] text-white text-xl font-bold mb-2">Arithmetic & Assignment</h4>
              <p className="text-sm text-slate-400 mb-4 flex-grow">Used to perform math calculations and assign values to variables.</p>
              <div className="bg-slate-900 p-4 rounded-lg font-['JetBrains_Mono'] text-sm border border-blue-500/10">
                <span className="text-slate-500 italic">// Arithmetic: + - * / % **</span><br/>
                <span className="text-slate-300"><span className="text-orange-400">10</span> % <span className="text-orange-400">3</span>;</span> <span className="text-slate-500 italic">// 1 (Modulus/Remainder)</span><br/>
                <span className="text-slate-300"><span className="text-orange-400">2</span> ** <span className="text-orange-400">3</span>;</span> <span className="text-slate-500 italic">// 8 (Exponentiation: 2^3)</span><br/><br/>
                
                <span className="text-slate-500 italic">// Assignment: = += -= *= /=</span><br/>
                <span className="text-purple-400">let</span> <span className="text-slate-300">x = </span><span className="text-orange-400">10</span><span className="text-slate-300">;</span><br/>
                <span className="text-slate-300">x += </span><span className="text-orange-400">5</span><span className="text-slate-300">;</span> <span className="text-slate-500 italic">// x is now 15 (Same as x = x + 5)</span>
              </div>
            </div>

            {/* 2. Comparison & Logical */}
            <div className="bg-slate-800/50 p-6 rounded-xl border border-blue-500/20 shadow-lg flex flex-col">
              <h4 className="font-['Syne'] text-white text-xl font-bold mb-2">Comparison & Logical</h4>
              <p className="text-sm text-slate-400 mb-4 flex-grow">Evaluate conditions. <code className="text-blue-300">&&</code> requires ALL conditions to be true. <code className="text-blue-300">||</code> requires at least ONE to be true.</p>
              <div className="bg-slate-900 p-4 rounded-lg font-['JetBrains_Mono'] text-sm border border-blue-500/10">
                <span className="text-slate-500 italic">// Comparison: &gt; &lt; &gt;= &lt;=</span><br/>
                <span className="text-slate-300"><span className="text-orange-400">5</span> &gt;= <span className="text-orange-400">3</span>;</span> <span className="text-slate-500 italic">// true</span><br/><br/>

                <span className="text-slate-500 italic">// Logical AND (&&) - Both must be true</span><br/>
                <span className="text-blue-400">true</span> <span className="text-indigo-400">&&</span> <span className="text-blue-400">false</span><span className="text-slate-300">;</span> <span className="text-slate-500 italic">// false</span><br/><br/>

                <span className="text-slate-500 italic">// Logical OR (||) - One must be true</span><br/>
                <span className="text-blue-400">true</span> <span className="text-indigo-400">||</span> <span className="text-blue-400">false</span><span className="text-slate-300">;</span> <span className="text-slate-500 italic">// true</span><br/><br/>

                <span className="text-slate-500 italic">// Logical NOT (!) - Inverts the boolean</span><br/>
                <span className="text-indigo-400">!</span><span className="text-blue-400">true</span><span className="text-slate-300">;</span> <span className="text-slate-500 italic">// false</span>
              </div>
            </div>

            {/* 3. Ternary Operator */}
            <div className="bg-slate-800/50 p-6 rounded-xl border border-blue-500/20 shadow-lg flex flex-col">
              <h4 className="font-['Syne'] text-white text-xl font-bold mb-2">Ternary Operator</h4>
              <p className="text-sm text-slate-400 mb-4 flex-grow">The only JavaScript operator that takes three operands. It is used as a clean, one-line shorthand for an <code className="text-blue-300">if...else</code> statement.</p>
              <div className="bg-slate-900 p-4 rounded-lg font-['JetBrains_Mono'] text-sm border border-blue-500/10">
                <span className="text-slate-500 italic">// Syntax: condition ? exprIfTrue : exprIfFalse</span><br/>
                <span className="text-purple-400">const</span> <span className="text-slate-300">age = </span><span className="text-orange-400">20</span><span className="text-slate-300">;</span><br/><br/>
                
                <span className="text-purple-400">const</span> <span className="text-slate-300">status = (age &gt;= </span><span className="text-orange-400">18</span><span className="text-slate-300">)</span><br/>
                &nbsp;&nbsp;<span className="text-indigo-400">?</span> <span className="text-cyan-300">"Adult"</span><br/>
                &nbsp;&nbsp;<span className="text-indigo-400">:</span> <span className="text-cyan-300">"Minor"</span><span className="text-slate-300">;</span><br/><br/>
                
                <span className="text-blue-400 font-bold">console</span><span className="text-slate-300">.</span><span className="text-indigo-300">log</span><span className="text-slate-300">(status);</span> <span className="text-slate-500 italic">// "Adult"</span>
              </div>
            </div>

            {/* 4. Bitwise Operators */}
            <div className="bg-slate-800/50 p-6 rounded-xl border border-blue-500/20 shadow-lg flex flex-col">
              <h4 className="font-['Syne'] text-white text-xl font-bold mb-2">Bitwise Operators</h4>
              <p className="text-sm text-slate-400 mb-4 flex-grow">Treats operands as a set of 32-bit binary digits (zeros and ones) rather than decimal numbers. Used for low-level math.</p>
              <div className="bg-slate-900 p-4 rounded-lg font-['JetBrains_Mono'] text-sm border border-blue-500/10">
                <span className="text-slate-500 italic">// Bitwise AND (&), OR (|), XOR (^), NOT (~)</span><br/>
                <span className="text-slate-300"><span className="text-orange-400">5</span> <span className="text-indigo-400">&</span> <span className="text-orange-400">1</span>;</span> <span className="text-slate-500 italic">// 1 (0101 AND 0001)</span><br/>
                <span className="text-slate-300"><span className="text-orange-400">5</span> <span className="text-indigo-400">|</span> <span className="text-orange-400">1</span>;</span> <span className="text-slate-500 italic">// 5 (0101 OR 0001)</span><br/>
                <span className="text-slate-300"><span className="text-indigo-400">~</span><span className="text-orange-400">5</span>;</span> <span className="text-slate-500 italic">// -6 (Inverts all bits)</span><br/><br/>

                <span className="text-slate-500 italic">// Bitwise Shifts: &lt;&lt; &gt;&gt; &gt;&gt;&gt;</span><br/>
                <span className="text-slate-300"><span className="text-orange-400">5</span> <span className="text-indigo-400">&lt;&lt;</span> <span className="text-orange-400">1</span>;</span> <span className="text-slate-500 italic">// 10 (Shifts bits left by 1)</span>
              </div>
            </div>

          </div>
        </section>

        <section>
          <h4 className="font-['Syne'] text-blue-300 text-2xl font-bold mb-4 mt-8">Strict vs. Loose Equality</h4>
          <ul className="space-y-4 text-slate-300">
            <li className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-800/40 p-4 rounded-lg border border-white/5">
              <code className="text-indigo-900 font-bold bg-indigo-400 px-3 py-1.5 rounded-md text-sm w-max">== (Loose)</code> 
              <span className="text-base">Checks for equality of value <strong>after</strong> attempting to convert the types (Type Coercion).</span>
            </li>
            <li className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-800/40 p-4 rounded-lg border border-white/5">
              <code className="text-blue-900 font-bold bg-blue-400 px-3 py-1.5 rounded-md text-sm w-max">=== (Strict)</code> 
              <span className="text-base">Checks for equality of <strong>both</strong> value and data type. <em>Always use this.</em></span>
            </li>
          </ul>
        </section>

        <section>
          <h4 className="font-['Syne'] text-blue-300 text-2xl font-bold mb-4 mt-8 flex items-center gap-3">
             Type Coercion (Implicit vs Explicit)
          </h4>
          <div className="grid gap-4">
            <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-blue-500 shadow-md">
              <strong className="text-white text-xl block mb-2 font-['Syne']">Implicit Coercion (Automatic)</strong>
              <code className="text-sm text-indigo-300 bg-slate-900 px-2 py-1 rounded">"5" + 1 // Returns "51"</code><br/>
              <code className="text-sm text-indigo-300 bg-slate-900 px-2 py-1 rounded mt-2 inline-block">"5" - 1 // Returns 4</code>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-indigo-500 shadow-md">
              <strong className="text-white text-xl block mb-2 font-['Syne']">Explicit Coercion (Manual)</strong>
              <code className="text-sm text-indigo-300 bg-slate-900 px-2 py-1 rounded">Number("5") // Returns 5</code><br/>
              <code className="text-sm text-indigo-300 bg-slate-900 px-2 py-1 rounded mt-2 inline-block">String(42)  // Returns "42"</code>
            </div>
          </div>
        </section>
      </div>
    )
  },
  {
    id: 4,
    title: 'Logic, Loops & Data',
    theme: 'amber',
    ambientBg: 'bg-amber-950/10',
    activeSidebar: 'bg-amber-500/10 border-amber-500 text-amber-300',
    inactiveSidebar: 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border-transparent',
    iconColor: 'text-amber-400',
    gradientText: 'from-amber-400 to-orange-500',
    icon: <Layers3 size={24} />,
    content: (
      <div className="space-y-10 text-slate-300 font-light text-lg leading-relaxed max-w-4xl">
        <section>
          <h4 className="font-['Syne'] text-amber-300 text-2xl font-bold mb-4">Decision Making (if / else)</h4>
          <p className="mb-4">Think of <code className="text-amber-300">if/else</code> statements like deciding what to wear: If it's raining, put on a raincoat. Else if it's sunny, wear sunglasses. Else (fallback), wear a sweater.</p>
          <div className="bg-slate-900 p-6 rounded-xl font-['JetBrains_Mono'] text-base border border-amber-500/20 shadow-inner overflow-x-auto">
            <span className="text-blue-400 font-bold">if</span> <span className="text-slate-300">(score &gt;= </span><span className="text-orange-400">90</span><span className="text-slate-300">) &#123;</span><br/>
            &nbsp;&nbsp;<span className="text-slate-300">grade = </span><span className="text-amber-300">'A'</span><span className="text-slate-300">;</span><br/>
            <span className="text-slate-300">&#125; </span><span className="text-blue-400 font-bold">else if</span> <span className="text-slate-300">(score &gt;= </span><span className="text-orange-400">80</span><span className="text-slate-300">) &#123;</span><br/>
            &nbsp;&nbsp;<span className="text-slate-300">grade = </span><span className="text-amber-300">'B'</span><span className="text-slate-300">;</span><br/>
            <span className="text-slate-300">&#125; </span><span className="text-blue-400 font-bold">else</span> <span className="text-slate-300">&#123;</span><br/>
            &nbsp;&nbsp;<span className="text-slate-300">grade = </span><span className="text-amber-300">'F'</span><span className="text-slate-300">;</span><br/>
            <span className="text-slate-300">&#125;</span>
          </div>
        </section>

        <section>
          <h4 className="font-['Syne'] text-amber-300 text-2xl font-bold mb-4 mt-8 flex items-center gap-3">
             Loops & Iteration
          </h4>
          <div className="grid gap-4">
            <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-amber-400 shadow-md">
              <strong className="text-white text-xl block mb-2 font-['Syne']">1. The `for` Loop</strong>
              <p className="text-slate-400 text-base mb-2">Used when you know <strong>exactly</strong> how many times to repeat an action.</p>
              <code className="text-sm text-orange-300 bg-slate-900 px-2 py-1 rounded">for (let i = 1; i &lt;= 5; i++) &#123; ... &#125;</code>
            </div>
            <div className="bg-slate-800/50 p-6 rounded-lg border-l-4 border-orange-500 shadow-md">
              <strong className="text-white text-xl block mb-2 font-['Syne']">2. The `while` Loop</strong>
              <p className="text-slate-400 text-base mb-2">Used when you want to keep looping <strong>as long as a condition is true</strong>.</p>
              <code className="text-sm text-orange-300 bg-slate-900 px-2 py-1 rounded">while (playerHealth &gt; 0) &#123; ... &#125;</code>
            </div>
          </div>
        </section>

       {/* --- NUMBERS & MATH --- */}
        <section>
          <h4 className="font-['Syne'] text-amber-300 text-2xl font-bold mb-4 mt-8">Numbers & The Math Object</h4>
          <p className="mb-4">In JavaScript, there is only one unified <code className="text-amber-300">number</code> type used for both integers (10) and floating-point decimals (3.14). They are implemented as 64-bit IEEE 754 floats.</p>
          
          <ul className="space-y-4 text-slate-300 mb-6">
            <li className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-800/40 p-4 rounded-lg border border-red-500/20">
              <code className="text-red-900 font-bold bg-red-400 px-3 py-1.5 rounded-md text-sm w-max">The Float Gotcha</code> 
              <span className="text-base"><code className="text-amber-300">0.1 + 0.2 === 0.3</code> is <strong>false</strong> (it returns <code className="text-orange-300">0.30000000000000004</code>). Never use floats for exact financial math!</span>
            </li>
            <li className="flex flex-col md:flex-row md:items-center gap-4 bg-slate-800/40 p-4 rounded-lg border border-white/5">
              <code className="text-orange-900 font-bold bg-orange-400 px-3 py-1.5 rounded-md text-sm w-max">NaN</code> 
              <span className="text-base">"Not a Number". It's the error code for failed math (e.g., <code className="text-amber-300">"hello" / 2</code>). Oddly, <code className="text-amber-300">NaN === NaN</code> is false!</span>
            </li>
          </ul>

          {/* Math Methods Breakdown */}
          <div className="bg-slate-800/50 p-6 rounded-xl border border-amber-500/30 shadow-lg mb-8">
            <h4 className="font-['Syne'] text-white text-xl font-bold mb-3">Built-in Math Methods</h4>
            <p className="text-slate-400 text-base mb-4">The global <code className="text-amber-300">Math</code> object provides mathematical constants and functions to manipulate numbers.</p>
            <div className="bg-slate-900 p-5 rounded-lg font-['JetBrains_Mono'] text-sm md:text-base border border-amber-500/20 overflow-x-auto">
              <span className="text-amber-400">Math</span><span className="text-slate-300">.</span><span className="text-blue-300">round</span><span className="text-slate-300">(</span><span className="text-orange-400">4.7</span><span className="text-slate-300">); </span><span className="text-slate-500 italic">// 5 (Standard rounding to nearest integer)</span><br/>
              <span className="text-amber-400">Math</span><span className="text-slate-300">.</span><span className="text-blue-300">ceil</span><span className="text-slate-300">(</span><span className="text-orange-400">4.2</span><span className="text-slate-300">);  </span><span className="text-slate-500 italic">// 5 (Always rounds UP to nearest integer)</span><br/>
              <span className="text-amber-400">Math</span><span className="text-slate-300">.</span><span className="text-blue-300">floor</span><span className="text-slate-300">(</span><span className="text-orange-400">4.9</span><span className="text-slate-300">); </span><span className="text-slate-500 italic">// 4 (Always rounds DOWN to nearest integer)</span><br/>
              <span className="text-amber-400">Math</span><span className="text-slate-300">.</span><span className="text-blue-300">trunc</span><span className="text-slate-300">(</span><span className="text-orange-400">4.9</span><span className="text-slate-300">); </span><span className="text-slate-500 italic">// 4 (Strips the decimal part entirely)</span><br/>
              <span className="text-amber-400">Math</span><span className="text-slate-300">.</span><span className="text-blue-300">max</span><span className="text-slate-300">(</span><span className="text-orange-400">10</span><span className="text-slate-300">, </span><span className="text-orange-400">-5</span><span className="text-slate-300">, </span><span className="text-orange-400">100</span><span className="text-slate-300">); </span><span className="text-slate-500 italic">// 100 (Finds the highest value)</span>
            </div>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-orange-500/30 relative overflow-hidden shadow-lg mt-6">
            <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <h4 className="font-['Syne'] text-white text-xl font-bold mb-3 relative z-10">Creating a Random Integer</h4>
            <p className="text-slate-400 text-base mb-4 relative z-10">Because <code className="text-orange-300">Math.random()</code> generates a decimal between 0 (inclusive) and 1 (exclusive), we have to scale, floor, and shift it to get whole numbers.</p>
            <div className="bg-slate-900 p-5 rounded-lg font-['JetBrains_Mono'] text-sm md:text-base border border-orange-500/20 overflow-x-auto relative z-10">
              <span className="text-slate-500 italic">// Generates a random integer between min and max (inclusive)</span><br/>
              <span className="text-blue-400 font-bold">function</span> <span className="text-amber-200">getRandomInt</span><span className="text-slate-300">(min, max) &#123;</span><br/>
              &nbsp;&nbsp;<span className="text-slate-500 italic">// 1. Calculate the number of possible outcomes</span><br/>
              &nbsp;&nbsp;<span className="text-purple-400">const</span> <span className="text-slate-300">range = max - min + </span><span className="text-orange-400">1</span><span className="text-slate-300">;</span><br/><br/>
              &nbsp;&nbsp;<span className="text-slate-500 italic">// 2. Scale it up, floor it to remove decimals, and add the min starting point</span><br/>
              &nbsp;&nbsp;<span className="text-purple-400">return</span> <span className="text-amber-400">Math</span><span className="text-slate-300">.</span><span className="text-blue-300">floor</span><span className="text-slate-300">(</span><span className="text-amber-400">Math</span><span className="text-slate-300">.</span><span className="text-blue-300">random</span><span className="text-slate-300">() * range) + min;</span><br/>
              <span className="text-slate-300">&#125;</span>
              <div className="my-5 bg-gradient-to-r from-amber-500/20 to-orange-500/5 border border-amber-500/30 border-l-4 border-l-amber-400 p-4 rounded-r-xl rounded-l-sm shadow-[0_0_20px_rgba(251,191,36,0.15)] relative overflow-hidden">
  {/* Subtle background glow */}
  <div className="absolute -top-4 -left-4 w-16 h-16 bg-amber-400/20 rounded-full blur-xl pointer-events-none"></div>
  
  <h3 className="font-['Syne'] text-amber-400 text-lg font-extrabold flex items-center gap-2 mb-2 relative z-10">
    <Sparkles size={18} className="animate-pulse" /> Note
  </h3>
  
  <span className="font-['JetBrains_Mono'] text-sm text-amber-100 bg-amber-950/60 border border-amber-500/20 px-3 py-1.5 rounded-md shadow-inner block w-fit relative z-10">
    <span className="text-amber-400/80 italic">Math.random() function is not used to generate the otp because it is not secure and can be predicted as it takes time clock as the seed value.</span>
  </span>
</div>
            </div>
          </div>
        </section>

        {/* --- STRINGS --- */}
        <section>
          <h4 className="font-['Syne'] text-amber-300 text-2xl font-bold mb-4 mt-12 flex items-center gap-3">
             Strings & Built-in Methods
          </h4>
          <p className="mb-6 text-slate-300">A string is a primitive data type used to represent textual data. <strong>The Golden Rule: Strings are immutable.</strong> You cannot change a string in place; string methods always return a <em>brand new</em> string.</p>
          
          <div className="bg-slate-900 p-6 rounded-xl font-['JetBrains_Mono'] text-sm md:text-base border border-amber-500/20 shadow-inner overflow-x-auto mb-8">
            <span className="text-purple-400">let</span> <span className="text-slate-300">text = </span><span className="text-amber-300">" JavaScript is awesome "</span><span className="text-slate-300">;</span><br/><br/>
            
            <span className="text-slate-500 italic">// 1. The .length Property</span><br/>
            <span className="text-blue-400 font-bold">console</span><span className="text-slate-300">.</span><span className="text-indigo-300">log</span><span className="text-slate-300">(text.</span><span className="text-indigo-200">length</span><span className="text-slate-300">); </span><span className="text-slate-500 italic">// 23 (Counts spaces too!)</span><br/><br/>

            <span className="text-slate-500 italic">// 2. Changing Case</span><br/>
            <span className="text-blue-400 font-bold">console</span><span className="text-slate-300">.</span><span className="text-indigo-300">log</span><span className="text-slate-300">(text.</span><span className="text-blue-300">toUpperCase</span><span className="text-slate-300">()); </span><span className="text-slate-500 italic">// " JAVASCRIPT IS AWESOME "</span><br/><br/>

            <span className="text-slate-500 italic">// 3. Cleaning Whitespace</span><br/>
            <span className="text-purple-400">let</span> <span className="text-slate-300">cleanText = text.</span><span className="text-blue-300">trim</span><span className="text-slate-300">(); </span><span className="text-slate-500 italic">// "JavaScript is awesome"</span><br/><br/>

            <span className="text-slate-500 italic">// 4. Extracting Substrings (start index, end index)</span><br/>
            <span className="text-blue-400 font-bold">console</span><span className="text-slate-300">.</span><span className="text-indigo-300">log</span><span className="text-slate-300">(cleanText.</span><span className="text-blue-300">slice</span><span className="text-slate-300">(</span><span className="text-orange-400">0</span><span className="text-slate-300">, </span><span className="text-orange-400">4</span><span className="text-slate-300">)); </span><span className="text-slate-500 italic">// "Java"</span><br/><br/>

            <span className="text-slate-500 italic">// 5. Replacing Text</span><br/>
            <span className="text-blue-400 font-bold">console</span><span className="text-slate-300">.</span><span className="text-indigo-300">log</span><span className="text-slate-300">(cleanText.</span><span className="text-blue-300">replace</span><span className="text-slate-300">(</span><span className="text-amber-300">"awesome"</span><span className="text-slate-300">, </span><span className="text-amber-300">"magic"</span><span className="text-slate-300">)); </span><span className="text-slate-500 italic">// "JavaScript is magic"</span><br/><br/>

            <span className="text-slate-500 italic">// 6. Splitting into an Array</span><br/>
            <span className="text-purple-400">let</span> <span className="text-slate-300">words = cleanText.</span><span className="text-blue-300">split</span><span className="text-slate-300">(</span><span className="text-amber-300">" "</span><span className="text-slate-300">); </span><span className="text-slate-500 italic">// ["JavaScript", "is", "awesome"]</span>
          </div>

          <div className="bg-slate-800/50 p-6 rounded-xl border border-orange-500/20 shadow-lg">
            <h4 className="font-['Syne'] text-white text-xl font-bold mb-3">Template Literals (ES6)</h4>
            <p className="text-base text-slate-400 mb-4">Created with backticks (<code className="text-amber-300">`</code>), they allow multi-line strings and direct variable interpolation (injecting variables) without messy <code className="text-amber-300">+</code> concatenation.</p>
            <div className="bg-slate-900 p-5 rounded-lg font-['JetBrains_Mono'] text-sm md:text-base border border-orange-500/20">
              <span className="text-purple-400">let</span> <span className="text-slate-300">lang = </span><span className="text-amber-300">"JS"</span><span className="text-slate-300">;</span><br/>
              <span className="text-purple-400">let</span> <span className="text-slate-300">age = </span><span className="text-orange-400">30</span><span className="text-slate-300">;</span><br/><br/>
              
              <span className="text-slate-500 italic">// Much cleaner than: "I love " + lang + " and I am " + age</span><br/>
              <span className="text-purple-400">let</span> <span className="text-slate-300">msg = </span><span className="text-amber-200">`I love $&#123;lang&#125; and next year I will be $&#123;age + <span className="text-orange-400">1</span>&#125;`</span><span className="text-slate-300">;</span><br/>
              <span className="text-blue-400 font-bold">console</span><span className="text-slate-300">.</span><span className="text-indigo-300">log</span><span className="text-slate-300">(msg); </span><span className="text-slate-500 italic">// "I love JS and next year I will be 31"</span>
            </div>
          </div>
        </section>
      </div>
    )
  }

];

export default function About() {
  const { id } = useParams();
  
  const activeId = parseInt(id) || 1;
  const activeModule = CURRICULUM_DATA.find(m => m.id === activeId);

  // Scroll to top when module changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!activeModule) {
    return <Navigate to="/module/1" replace />;
  }

  return (
    <div className={`min-h-screen flex flex-col md:flex-row bg-slate-950 font-['DM_Sans'] transition-colors duration-1000 ${activeModule.ambientBg}`}>
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-full md:w-80 lg:w-96 border-b md:border-b-0 md:border-r border-white/10 bg-slate-900/50 backdrop-blur-xl flex flex-col z-20">
        <div className="p-8 border-b border-white/5">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-6">
            <ArrowRight size={16} className="rotate-180" /> Back to Home
          </Link>
          <h2 className="font-['Syne'] text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <BookOpen size={24} className={activeModule.iconColor} />
            Curriculum
          </h2>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {CURRICULUM_DATA.map((module) => {
            const isActive = module.id === activeId;
            return (
              <Link
                key={module.id}
                to={`/module/${module.id}`}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border-l-4 transition-all duration-300 ${
                  isActive ? module.activeSidebar : module.inactiveSidebar
                }`}
              >
                <div className={`p-2 rounded-lg ${isActive ? 'bg-white/10' : 'bg-slate-800'}`}>
                  {React.cloneElement(module.icon, { 
                    className: isActive ? module.iconColor : 'text-slate-400',
                    size: 20
                  })}
                </div>
                <div className="text-left">
                  <div className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest font-bold opacity-70 mb-1">
                    Module {module.id.toString().padStart(2, '0')}
                  </div>
                  <div className={`font-semibold text-sm ${isActive ? 'text-white' : ''}`}>
                    {module.title}
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 overflow-y-auto relative scroll-smooth selection:bg-white/20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="p-8 md:p-16 lg:p-24"
          >
            {/* Header Area */}
            <header className="mb-16">
              <div className="inline-flex items-center gap-2 font-['JetBrains_Mono'] text-sm tracking-widest font-bold uppercase mb-4 opacity-80">
                <span className={activeModule.iconColor}>Module {activeModule.id.toString().padStart(2, '0')}</span>
              </div>
              <h1 className={`font-['Syne'] text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r ${activeModule.gradientText}`}>
                {activeModule.title}
              </h1>
            </header>

            {/* Injected Content */}
            {activeModule.content}

          </motion.div>
        </AnimatePresence>
      </main>

    </div>
  );
}