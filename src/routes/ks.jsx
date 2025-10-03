import {memo} from 'react'
import {useLoaderData} from 'react-router'
import color from '~/util/color'

const loader = async ({request}) => {
  const m = Object.groupBy([1, 2, 3, 4, 5, 6, 7], (num, index) => {
    return num % 2 === 0 ? 'even' : 'odd'
  })

  return {node_version: process.version, ...m}
}

const T = memo(({k}) => {
  return (
    <table>
      <caption>{k} vivid</caption>
      <thead>
        <tr>
          <th scope='col'>Color</th>
          <th scope='col'>Token</th>
          <th scope='col'>Family</th>
          <th scope='col'>Grade</th>
          <th scope='col'>Variant</th>
          <th scope='col'>Hex</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(color[k].v).map((e, i) => (
          <tr key={i}>
            <th scope='row' data-title='Color'>
              <div style={{width: '100%', backgroundColor: e[1]}}>&nbsp;</div>
            </th>
            <td data-title='Token'>
              {k}-{e[0]}v
            </td>
            <td data-title='Family'>{k}_vivid</td>
            <td data-title='Grade'>{e[0]}</td>
            <td data-title='Variant'>vivid</td>
            <td data-title='Hex equivalent'>{e[1]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
})

const Z = memo(() => {
  const data = useLoaderData()

  return (
    <>
      <header>
        <h1>~/</h1>
        <h2>h2</h2>
        <h3>h3</h3>
        <h4>h4</h4>
        <h5>h5</h5>
        <h6>h6</h6>

        <pre>{JSON.stringify(data, null, 2)}</pre>

        <p>
          Page Subheading with <mark>highlighting</mark>
        </p>
        <p>Everything in header is centered</p>
        <br/>
        <p>
          <a href='#'>
            <i>Italic Link Button</i>
          </a>
          <a href='#'>
            <b>Bold Link Button &rarr;</b>
          </a>
        </p>
      </header>

      <h2>Typography & semantics</h2>
      <p>
        The a tag stands for <a href='#'>anchor</a> from old hypertext speak.
        You can use <abbr title='abbreviation'>abbr</abbr> to abbreviate
        things.
        <q>
          <em>q</em> is for creating a short quotation
        </q>
        , great for getting smart quotes in without thinking about symbols, and
        also making the page more semantic. If you want to emphasise text you
        can use or <em>em</em> to do that, depending on the need for style or
        semantic emphasis.
      </p>

      <section>
        <aside>
          <h3>This is a column</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </aside>
        <aside>
          <h3>This is a column</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </aside>
        <aside>
          <h3>This is a column</h3>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
        </aside>
      </section>

      <hgroup>
        <h4>Some title smaller</h4>
        <h1>Big heading</h1>
      </hgroup>

      <blockquote cite='http://w3c.github.io/html-reference/blockquote.html'>
        <q>Big quote</q>
        <p>"Quote"</p>
        <cite>- Attribution</cite>
      </blockquote>

      <p>
        Citation of titles aren't usually visible <cite>cite</cite> the same is
        true of <data value='data-value-goes-here'>data</data>. There's also
        few cases where you need <ins>ins (inserted text)</ins> or
        <del>del (which is deleted text)</del>
        unless you're tracking changes. Similarly the <em>s</em> tag specifies
        text that is no longer correct, <s>accurate or relevant</s>. The{' '}
        <dfn>dfn</dfn> tag represents the defining instance of a term in HTML,
        which could be useful for semantic expression.
      </p>

      <p>Some microformats and search engines can understand your address:</p>
      <address>address, street and postcode</address>

      <h3>Phrase tags</h3>
      <p>
        The human phrase tags are <em>em</em> which
        <em>renders as emphasized text</em>. and <em>strong</em> which
        <strong>defines important text</strong>.
      </p>
      <p>
        Then we have a set of computer related tags, which we style all the
        same, they are
        <em>samp</em>,
        <samp>defines sample output from a computer program</samp>,<em>kdb</em>{' '}
        which <kbd>defines keyboard input</kbd> and <em>var</em>
        which
        <var>defines a variable</var>. These are super rare, so they all look
        the same to save writing styles.
      </p>

      <p>
        <var>em</var> Renders as <em>emphasized text</em>
      </p>
      <p>
        <var>strong</var> Defines <strong>important text</strong>
      </p>
      <p>
        <var>code</var> Defines a piece of <code>computer code</code>
      </p>
      <p>
        <var>samp</var> Defines <samp>sample output</samp> from a computer
        program
      </p>
      <p>
        <var>kbd</var> Defines <kbd>keyboard</kbd> input
      </p>
      <p>
        <var>var</var> Defines a variable like <var>OK</var>
      </p>

      <h3>Pre, samp & code</h3>
      <p>
        Then there's <em>code</em> which in this framework's opion is more like
        address and used as a block rather than an inline.
      </p>
      <code> Defines a piece of computer code</code>
      <pre>
        The pre tag defines preformatted text. It's at the same level as p.
      </pre>
      <pre> — preformatted text</pre>
      <pre>
        <code> — code block</code>
      </pre>
      <pre>
        <samp> — computer output block</samp>
      </pre>
      <samp> — inline computer output</samp>

      <h3>the b, i, u & strong tags</h3>
      <p>
        <b>b</b> and <strong>strong</strong> are there for emphasis. We add
        basic typographical queues here. The <i>i tag</i> defines a part of
        text in an alternate voice or mood usually displayed in italic. The
        <u>u tag</u> represents some text that should be stylistically
        different from normal text, such as misspelled words or proper nouns in
        Chinese.
      </p>

      <p>
        Use these elements only when there is not a more appropriate semantic
        element, such as: em, strong, mark, cite, dfn.
      </p>

      <p>
        <small>
          The <em>small</em> tag defines smaller text
          <small>(and other side comments)</small>.
        </small>
        This text contains <sub>subscript</sub> text. This text contains
        <sup>superscript</sup> text. <em>Time</em> is a tag for semanticly
        adding timestamps like for
        <time dateTime='2020-02-14 9:00'>Valentines day 2020</time>.
        <var>var</var> tag is a phrase tag. It defines a variable.
      </p>

      <p>
        Use the <mark>mark</mark> tag if you want to highlight parts of your
        text.
      </p>

      <details>
        <summary>Summary is the visible part of a details toggle</summary>
        details tag contains the content that is hidden.
      </details>

      <hr/>

      <h2>Headings and paragraphs</h2>
      <p>
        That was a heading level 1, often the biggest heading. Really this is
        about creating good semantic page structure for accessibility.
      </p>
      <h2>h2 heading</h2>
      <p>
        That was a heading level 2, usually smaller than the previous heading.
        Really this is about creating good semantic page structure for
        accessibility.
      </p>
      <h3>h3 heading</h3>
      <p>
        That was a heading level 2, usually smaller than the previous heading.
        Really this is about creating good semantic page structure for
        accessibility.
      </p>
      <h4>h4 heading</h4>
      <p>
        That was a heading level 2, usually smaller than the previous heading.
        Really this is about creating good semantic page structure for
        accessibility.
      </p>
      <h5>h5 heading</h5>
      <p>
        That was a heading level 2, usually smaller than the previous heading.
        Really this is about creating good semantic page structure for
        accessibility.
      </p>
      <h6>h6 heading</h6>
      <p>
        That was a heading level 2, usually smaller than the previous heading.
        Really this is about creating good semantic page structure for
        accessibility.
      </p>

      <hr/>

      <h2>Table</h2>

      <section>
        <table>
          <caption>&lt;system-color&gt;</caption>
          <tbody>
            {[
              'accentcolor',
              'accentcolortext',
              'activetext',
              'buttonborder',
              'buttonface',
              'buttontext',
              'canvas',
              'canvastext',
              'field',
              'fieldtext',
              'graytext',
              'highlight',
              'highlighttext',
              'linktext',
              'mark',
              'marktext',
              'selecteditem',
              'selecteditemtext',
              'visitedtext'
            ].map((e, i) => (
              <tr key={i}>
                <td data-title={e}>{e}</td>
                <td data-title={e} style={{backgroundColor: e}}>
                  {e}
                </td>
                <td data-title={e} style={{color: e}}>
                  {e}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <table>
          <caption>&lt;system-color&gt; - deprecated</caption>
          <tbody>
            {[
              'activeborder',
              'activecaption',
              'appworkspace',
              'background',
              'buttonhighlight',
              'buttonshadow',
              'captiontext',
              'inactiveborder',
              'inactivecaption',
              'inactivecaptiontext',
              'infobackground',
              'infotext',
              'menu',
              'menutext',
              'scrollbar',
              'threeddarkshadow',
              'threedface',
              'threedhighlight',
              'threedlightshadow',
              'threedshadow',
              'window',
              'windowframe',
              'windowtext'
            ].map((e, i) => (
              <tr key={i}>
                <td data-title={e}>{e}</td>
                <td data-title={e} style={{backgroundColor: e}}>
                  {e}
                </td>
                <td data-title={e} style={{color: e}}>
                  {e}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={{'--c': 0}}>
        <T k='mint_cool' />
        <T k='gold' />
        <T k='green_warm' />
      </section>

      <section>
        <table>
          <caption>caption</caption>
          <thead>
            <tr>
              <th>Name</th>
              <th>Variable</th>
              <th>Default</th>
              <th>Type</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td data-title='Name'>Border color</td>
              <td data-title='Variable'>
                <code>$theme-card-border-color</code>
              </td>
              <td data-title='Default'>"base-lighter"</td>
              <td data-title='Type'>
                <a href='/design-tokens/color'>color</a>
              </td>
              <td data-title='Description'>Stroke color of card.</td>
            </tr>
            <tr>
              <td data-title='Name'>Border radius</td>
              <td data-title='Variable'>
                <code>$theme-card-border-radius</code>
              </td>
              <td data-title='Default'>"lg"</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>Border radius of card.</td>
            </tr>
            <tr>
              <td data-title='Name'>Border width</td>
              <td data-title='Variable'>
                <code>$theme-card-border-width</code>
              </td>
              <td data-title='Default'>2px</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>Stroke thickness of card.</td>
            </tr>
            <tr>
              <td data-title='Name'>Gap</td>
              <td data-title='Variable'>
                <code>$theme-card-gap</code>
              </td>
              <td data-title='Default'>2</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>
                Gap between cards in a card group.
              </td>
            </tr>
            <tr>
              <td data-title='Name'>Flag minimum width</td>
              <td data-title='Variable'>
                <code>$theme-card-flag-min-width</code>
              </td>
              <td data-title='Default'>"tablet"</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>
                Width at which flag cards change to horizontal layout.
              </td>
            </tr>
            <tr>
              <td data-title='Name'>Flag image width</td>
              <td data-title='Variable'>
                <code>$theme-card-flag-image-width</code>
              </td>
              <td data-title='Default'>"card-lg"</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>
                Fixed image width in the card flag variant.
              </td>
            </tr>
            <tr>
              <td data-title='Name'>Font family</td>
              <td data-title='Variable'>
                <code>$theme-card-font-family</code>
              </td>
              <td data-title='Default'>"body"</td>
              <td data-title='Type'>
                <a href='/design-tokens/typesetting/font-family'>family</a>
              </td>
              <td data-title='Description'>Font family for card body.</td>
            </tr>
            <tr>
              <td data-title='Name'>Header typeset</td>
              <td data-title='Variable'>
                <code>$theme-card-header-typeset</code>
              </td>
              <td data-title='Default'>"heading", "lg", 2</td>
              <td data-title='Type'>
                <a href='/design-tokens/typesetting/font-family'>family</a>
                <a href='/design-tokens/typesetting/font-size'>size</a>
                <a href='/design-tokens/typesetting/line-height'>
                  line-height
                </a>
              </td>
              <td data-title='Description'>
                Family, size, and line height of the heading.
              </td>
            </tr>
            <tr>
              <td data-title='Name'>Margin bottom</td>
              <td data-title='Variable'>
                <code>$theme-card-margin-bottom</code>
              </td>
              <td data-title='Default'>4</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>Bottom margin for card.</td>
            </tr>
            <tr>
              <td data-title='Name'>Perimeter padding</td>
              <td data-title='Variable'>
                <code>$theme-card-padding-perimeter</code>
              </td>
              <td data-title='Default'>3</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>
                Padding between card elements and card border.
              </td>
            </tr>
            <tr>
              <td data-title='Name'>Vertical padding</td>
              <td data-title='Variable'>
                <code>$theme-card-padding-y</code>
              </td>
              <td data-title='Default'>2</td>
              <td data-title='Type'>
                <a href='/design-tokens/spacing-units'>units</a>
              </td>
              <td data-title='Description'>
                Vertical padding between card elements.
              </td>
            </tr>
          </tbody>
        </table>

        <table>
          <caption>caption</caption>
          <thead>
            <tr>
              <th scope='col'>Breakpoint name</th>
              <th scope='col'>Width</th>
              <th scope='col'>Default</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>card</span>
              </td>
              <td data-title='Width'>
                <span>160px</span>
              </td>
              <td data-title='Default'>
                <span>false</span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>card-lg</span>
              </td>
              <td data-title='Width'>
                <span>240px</span>
              </td>
              <td data-title='Default'>
                <span>false</span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>mobile</span>
              </td>
              <td data-title='Width'>
                <span>320px</span>
              </td>
              <td data-title='Default'>
                <span>false</span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>mobile-lg</span>
              </td>
              <td data-title='Width'>
                <span>480px</span>
              </td>
              <td data-title='Default'>
                <span>
                  <span>true</span>
                </span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>tablet</span>
              </td>
              <td data-title='Width'>
                <span>640px</span>
              </td>
              <td data-title='Default'>
                <span>
                  <span>true</span>
                </span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>tablet-lg</span>
              </td>
              <td data-title='Width'>
                <span>880px</span>
              </td>
              <td data-title='Default'>
                <span>false</span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>desktop</span>
              </td>
              <td data-title='Width'>
                <span>1024px</span>
              </td>
              <td data-title='Default'>
                <span>
                  <span>true</span>
                </span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>desktop-lg</span>
              </td>
              <td data-title='Width'>
                <span>1200px</span>
              </td>
              <td data-title='Default'>
                <span>false</span>
              </td>
            </tr>
            <tr>
              <td scope='row' data-title='Breakpoint'>
                <span>widescreen</span>
              </td>
              <td data-title='Width'>
                <span>1400px</span>
              </td>
              <td data-title='Default'>
                <span>false</span>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <hr/>

      <h2>Forms and field widgets</h2>
      <form>
        <section style={{'--c': 0}}>
          <fieldset
            data-error={'actionData?.formError || actionData?.fieldErrors'}
            data-form-error={'actionData?.formError'}>
            <legend>login</legend>
            <label data-field-error={'actionData?.fieldErrors?.username'}>
              username
              <input type='text' autoComplete='off' />
            </label>
            <label data-field-error={'actionData?.fieldErrors?.password'}>
              password
              <input type='password' autoComplete='off' />
            </label>

            <div>
              <button type='submit'>submit</button>
            </div>
          </fieldset>
        </section>
      </form>

      <form>
        <section style={{'--c': 0}}>
          <fieldset>
            <legend>Text fields</legend>
            <label>
              text
              <input type='text' autoComplete='off' />
            </label>
            <label>
              email
              <input type='email' autoComplete='off' />
            </label>
            <label>
              Search button
              <input type='search' autoComplete='off' />
            </label>
            <label>
              url
              <input type='url' autoComplete='off' />
            </label>
            <label>
              tel
              <input type='tel' autoComplete='off' />
            </label>
            <label>
              number
              <input type='number' autoComplete='off' />
            </label>
            <label>
              password
              <input type='password' autoComplete='off' />
            </label>
            <label>
              Datalist
              <input list='browsers' autoComplete='off' />
              <datalist id='browsers'>
                <option value='All'>All</option>
                <option value='Internet Explorer'>Internet Explorer</option>
                <option value='Firefox'>Firefox</option>
                <option value='Chrome'>Chrome</option>
                <option value='Opera'>Opera</option>
                <option value='Safari'>Safari</option>
              </datalist>
            </label>
            <label>
              Text area
              <textarea defaultValue='Text area' />
            </label>

            <div>
              <button>button</button>
              <button type='reset'>reset</button>
              <button type='submit'>submit</button>
            </div>
          </fieldset>

          <fieldset>
            <legend>Dates and times</legend>
            <label>
              date
              <input type='date' autoComplete='off' />
            </label>
            <label>
              datetime-local
              <input type='datetime-local' autoComplete='off' />
            </label>
            <div>
              <label>
                time
                <input type='time' autoComplete='off' />
              </label>
              <label>
                week
                <input type='week' autoComplete='off' />
              </label>
              <label>
                month
                <input type='month' autoComplete='off' />
              </label>
            </div>
          </fieldset>

          <fieldset>
            <legend>Outputs - formula fields</legend>

            <label>
              A range added to a number field
              <input type='range' id='a' defaultValue='50' />
            </label>
            <label>
              +<input type='number' id='b' defaultValue='50' />=
            </label>
            <output name='x' htmlFor='a b'></output>
          </fieldset>

          <fieldset style={{'--c': 0}}>
            <legend>Text fields</legend>
            <label>
              text
              <input type='text' autoComplete='off' />
            </label>
            <label>
              email
              <input type='email' autoComplete='off' />
            </label>
            <label>
              Search button
              <input type='search' autoComplete='off' />
            </label>
            <label>
              url
              <input type='url' autoComplete='off' />
            </label>
            <label>
              tel
              <input type='tel' autoComplete='off' />
            </label>
            <label>
              number
              <input type='number' autoComplete='off' />
            </label>
            <label>
              Datalist
              <input list='browsers' autoComplete='off' />
              <datalist>
                <option value='All'>All</option>
                <option value='Internet Explorer'>Internet Explorer</option>
                <option value='Firefox'>Firefox</option>
                <option value='Chrome'>Chrome</option>
                <option value='Opera'>Opera</option>
                <option value='Safari'>Safari</option>
              </datalist>
            </label>
            <label>
              Text area
              <textarea defaultValue='Text area' />
            </label>
          </fieldset>
        </section>

        <section style={{'--c': 0}}>
          <fieldset>
            <legend>Selects &amp; option groups</legend>

            <label>
              Select field
              <select>
                <optgroup label='optgroup'>
                  <option value='value1'>option</option>
                  <option value='value2'>option</option>
                  <option value='value3'>option</option>
                </optgroup>
                <optgroup label='optgroup'>
                  <option value='value1'>option</option>
                  <option value='value2'>option</option>
                  <option value='value3'>option</option>
                </optgroup>
              </select>
            </label>

            <hr/>

            <label>
              Checkbox
              <input type='checkbox' autoComplete='off' />
            </label>

            <label>
              Checkbox 2
              <input type='checkbox' autoComplete='off' />
            </label>

            <hr/>

            <div>
              <label>
                Checkbox 2
                <input type='checkbox' />
              </label>
              <label>
                Checkbox 2
                <input type='checkbox' />
              </label>
            </div>

            <div>
              <label>
                Radio
                <input type='radio' name='group1' />
              </label>
              <label>
                Radio 2
                <input type='radio' name='group1' />
              </label>
            </div>

            <hr/>

            <label>
              Yes
              <input type='radio' name='group2' />
            </label>
            <label>
              No
              <input type='radio' name='group2' />
            </label>
            <label>
              Other
              <input type='radio' name='group2' />
            </label>
          </fieldset>
          <fieldset>
            <legend>Legend</legend>

            <label>
              color
              <input type='color' />
            </label>
            <label>
              file
              <input type='file' />
            </label>
          </fieldset>

          <fieldset>
            <legend>Buttons</legend>
            <div>
              <button>button</button>
              <button type='reset'>reset</button>
              <button type='submit'>submit</button>
            </div>

            <div>
              <button>button</button>
              <button type='reset'>reset</button>
              <button type='submit'>submit</button>
            </div>
          </fieldset>
        </section>
      </form>

      <hr/>

      <h2>Lists</h2>
      <section>
        <div>
          <ul>
            <li>Unordered list item</li>
            <li>Unordered list item</li>
            <li>Unordered list item</li>
            <li>Unordered list item</li>
          </ul>
        </div>
        <div>
          <ol>
            <li>Ordered list item</li>
            <li>Ordered list item</li>
            <li>Ordered list item</li>
            <li>Ordered list item</li>
          </ol>
        </div>
        <div>
          <dl>
            <dt>Definition term</dt>
            <dd>Definition description</dd>
            <dt>Definition term</dt>
            <dd>Definition description</dd>
            <dt>Definition term</dt>
            <dd>Definition description</dd>
            <dt>Definition term</dt>
            <dd>Definition description</dd>
          </dl>
        </div>
      </section>

      <hr/>

      <h2>Media</h2>
      <h3>SVG</h3>
      <svg width='100' height='100'>
        <circle
          cx='50'
          cy='50'
          r='40'
          stroke='lime'
          strokeWidth='4'
          fill='gold'
        />
      </svg>

      <h3>Meters & Progress bars</h3>
      <meter min='0' low='10' optimum='50' high='90' max='100' value='40'>
        10 out of 100
      </meter>
      <meter low='.25' optimum='.2' high='.75' value='.8'></meter>
      <meter low='.25' optimum='.8' high='.75' value='.2'></meter>
      <meter low='.25' optimum='.85' high='.75' value='.5'></meter>
      <meter low='.25' optimum='.5' high='.75' value='.5'></meter>
      <progress value='65' max='100'></progress>

      <hr/>

      <h2>Tables</h2>
      <table>
        <caption>
          The caption tag goes straight after <em>table</em>.
        </caption>
        <thead>
          <tr>
            <th>Month</th>
            <th>Savings</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label='Month'>January</td>
            <td data-label='Savings'>$100</td>
          </tr>
          <tr>
            <td data-label='Month'>February</td>
            <td data-label='Savings'>$80</td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td data-label='Sum'>Sum</td>
            <td data-label='Savings'>$180</td>
          </tr>
        </tfoot>
      </table>

      <hr/>

      <h2>Internationalisation</h2>
      <section>
        <div>
          <h3>BDO & BDI</h3>
          <p>
            Sometimes you need text to change direction mid-flow, this is what{' '}
            <bdi>BDI</bdi> is for, a great example is usernames.
          </p>
          <bdo dir='rtl'>
            <p>
              عندما يريد العالم أن �يتكلم � ، فهو يتحدث بلغة يونيكود. تسجل الآن
              لحضور المؤتمر الدولي العاشر ليونيكود (Unicode Conference)، الذي
              سيعقد في 10-12 آذار 1997 بمدينة ماينتس، ألمانيا. و سيجمع المؤتمر
              بين خبراء من كافة قطاعات الصناعة على الشبكة العالمية انترنيت
              ويونيكود، حيث ستتم، على الصعيدين الدولي والمحلي على حد سواء
              مناقشة سبل استخدام يونكود في النظم القائمة وفيما يخص التطبيقات
              الحاسوبية، الخطوط، تصميم النصوص والحوسبة متعددة اللغات.
            </p>
            <p>ممممم</p>
          </bdo>
          <p>
            Which is useful for wrapping blocks of content with languages that
            flow in that direction.
          </p>
        </div>
        <div>
          <h3>Ruby</h3>
          <p>
            A ruby annotation is a small extra text, attached to the main text
            to indicate the pronunciation or meaning of the corresponding
            characters. This kind of annotation is often used in Japanese
            publications. The <em>rp</em> tag can be used to provide
            parentheses around a ruby text, to be shown by browsers that do not
            support ruby annotations. The <em>rt</em> tag defines an
            explanation or pronunciation of characters (for East Asian
            typography) in a ruby annotation.
          </p>
        </div>
      </section>

      <hr/>

      <h2>Page structural elements</h2>

      <header>
        <h3>Header</h3>
        <p>
          The header element represents a container for introductory content or
          a set of navigational links.A header element typically contains: one
          or more heading elements (h1 - h6), logo & branding etc. You can have
          several header elements in one document.
        </p>
        <p>
          <em>Note:</em> A header tag cannot be placed within a footer, address
          or another header element.
        </p>
      </header>

      <section>
        <article>
          <h3>Article</h3>
          <p>
            The <em>article</em> tag specifies independent, self-contained
            content. An article should make sense on its own and it should be
            possible to distribute it independently from the rest of the site.
          </p>
        </article>

        <aside>
          <h3>Aside</h3>
          <p>
            The <em>aside</em> tag defines some content aside from the content
            it is placed in. The aside content should be related to the
            surrounding content.
          </p>
        </aside>
      </section>

      <hr/>

      <h3>DIVs don't do anything</h3>
      <div>
        <p>
          As it should be I've left them alone, this means they can be
          containers, you can add styling or classes to them to build what you
          want.
        </p>
      </div>
    </>
  )
})

export {
  loader,
  Z as default
}
