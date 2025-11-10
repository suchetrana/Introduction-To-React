React follows a rule:

A component must return something that React can render.

JSX -> Describe that what  UI should look like.
A syntax like HTML, but it’s actually syntactic sugar for React.createElement().

JSX code converts to JS this done by babel

JSX code
<button>I'm a button</button>

behind the scene converted to this: 
React.createElement("button", null, "I'm a button");

The return() gives React the “virtual DOM structure” it should build and display.

Q: Why it’s written in parentheses ()
Ans:
    This is just a JavaScript convenience:
    JSX often spans multiple lines.
    Using parentheses keeps it clean and avoids automatic semicolon insertion errors.


        Without parentheses:
        JSX
            return 
            <button>I'm a button</button>;
                
        JavaScript would interpret it as:
        return; // nothing returned

