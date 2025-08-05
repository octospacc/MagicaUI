import CodeBlock from '@theme/CodeBlock';
import { LoremIpsum, loremIpsum } from "react-lorem-ipsum";
import { renderToStaticMarkup } from 'react-dom/server';

These are examples on how to implement specific common things that don't neatly fit in other pages.

## Login Form

```html preview
<form>
    <div class="mu-matrix mu-gap-table">
        <div>
            <label class="mu-shrink" for="username">Username</label>
            <input class="mu-expand mu-input" type="text" placeholder="username" id="username" required />
        </div>

        <label>
            <span  class="mu-shrink">Password</span>
            <input class="mu-expand mu-input" type="password" placeholder="********" required />
        </label>
    </div>

    <input type="submit" class="mu-button" />
</form>
```

<!-- <div>
    <div class="mu-shrink">
        <div>
            <label for="username">Username</label>
        </div>
    </div>
    <div class="mu-expand">
        <div>
            <input class="mu-input" type="text" placeholder="username" id="username" required />
        </div>
    </div>
</div> -->

<!-- <div>
    <label class="mu-shrink">Password</label>
    <input class="mu-expand mu-input" type="password" placeholder="********" required />
</div> -->

<!-- <label>
    <div class="mu-shrink">
        <span>Password</span>
    </div>
    <div class="mu-expand">
        <input class="mu-input" type="password" placeholder="********" required />
    </div>
</label> -->

## Columns Auto

<CodeBlock language="html" metastring="preview">
{`<div class="mu-vector mu-gap-table">
    <div class="collapse">${renderToStaticMarkup(<LoremIpsum random={true} startWithLoremIpsum={false} />)}</div>
    <div class="collapse">${renderToStaticMarkup(<LoremIpsum random={true} startWithLoremIpsum={false} />)}</div>
</div>`}
</CodeBlock>

<CodeBlock language="html" metastring="preview">
{`<div class="mu-vector mu-gap-table">
    <div class="collapse">${renderToStaticMarkup(<LoremIpsum random={true} startWithLoremIpsum={false} />)}</div>
    <div class="collapse">${renderToStaticMarkup(<LoremIpsum random={true} startWithLoremIpsum={false} />)}</div>
    <div class="collapse">${renderToStaticMarkup(<LoremIpsum random={true} startWithLoremIpsum={false} />)}</div>
</div>`}
</CodeBlock>

## WIP

```html preview # { "height": "300px", "overflow": "auto", "maxWidth": "400px" }
<div class="mu-vector mu-sticky-top">
    <h2>Title</h2>
    <div class="mu-align-right">
        <button>💖</button>
        <button>➕</button>
    </div>
</div>
<div>
    <div class="mu-vector">
        <div>Name</div>
        <div class="mu-align-right">
            <button>🎹</button>
        </div>
    </div>
    <img src="https://picsum.photos/400" />
    <div class="mu-vector">
        <div>
            <button>💖</button>
            <button>👁️‍🗨️</button>
            <button>♻️</button>
        </div>
        <div class="mu-align-right">
            <button>🔖</button>
        </div>
    </div>
    <div>Status</div>
    <p>Description</p>
</div>
<div class="mu-vector mu-sticky-bottom" style="height: 32px;">
    <div><button class="mu-expand mu-button">🏠</button></div>
    <div><button class="mu-expand mu-button">🔍</button></div>
    <div><button class="mu-expand mu-button">🎬</button></div>
    <div><button class="mu-expand mu-button">💬</button></div>
    <div><button class="mu-expand mu-button">👤</button></div>
</div>
```
