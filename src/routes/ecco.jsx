import {memo} from 'react'
import {Form, useActionData, useNavigation} from 'react-router'
import {fdo} from '~/util'
import {post} from '~/util/util.server'

const action = async ({request}) =>
  post(request, 'ecco', fdo(await request.formData()))

const state = {
  idle: true,
  submitting: false,
  loading: false
}

const Z = memo(() => {
  const actionData = useActionData()
  const nav = useNavigation()

  return (
    <>
      <h1>echo</h1>
      <section>
        <Form
          style={{'--c': 0}}
          disabled={state[nav.state]}
          method='POST'
          action='./'>
          <input
            name='hidden'
            type='hidden'
            value={actionData?.hidden ?? 'hidden'}
          />
          <input name='hidden' type='hidden' value={'hidden again'} />

          <input
            type='hidden'
            name='_ty'
            value={JSON.stringify({
              delay: 'd'
            })}
          />

          <section style={{'--c': 0}}>
            <fieldset data-state={nav.state} data-error={actionData?.error}>
              <legend>delayed response from server</legend>

              <label>
                delay by milliseconds
                <input name='delay' type='number' autoComplete='off' />
              </label>
            </fieldset>
          </section>

          <section style={{'--c': 0}}>
            <fieldset data-state={nav.state} data-error={actionData?.error}>
              <legend>text</legend>

              <label>
                text
                <input
                  name='text'
                  type='text'
                  defaultValue={actionData?.text ?? 'xxx'}
                />
              </label>

              <label>
                txtarea
                <textarea name='textarea' defaultValue='xxx' />
              </label>

              <label>
                color
                <input name='color' type='color' defaultValue='#00ff00' />
              </label>

              <label>
                number
                <input name='number' type='number' defaultValue={37} />
              </label>

              <label>
                range
                <input name='range' type='range' defaultValue={73} />
              </label>
            </fieldset>
          </section>

          <section style={{'--c': 0}}>
            <fieldset data-state={nav.state} data-error={actionData?.error}>
              <legend>selects</legend>

              <div>
                <label>
                  select
                  <select multiple={true} name='select'>
                    <option value={0}>zero</option>
                    <option value={1}>one</option>
                    <option value={2}>two</option>
                    <option value={'apples'}>apples</option>
                    <option value={'oranges'}>oranges</option>
                  </select>
                </label>

                <label>
                  select
                  <select defaultValue={'apples'} name='select'>
                    <option value={0}>zero</option>
                    <option value={1}>one</option>
                    <option value={2}>two</option>
                    <option value={'apples'}>apples</option>
                    <option value={'oranges'}>oranges</option>
                  </select>
                </label>
              </div>

              <label>
                datalist
                <input
                  name='datalist'
                  type='text'
                  defaultValue='Safari'
                  list='browsers'
                />
                <datalist id='browsers'>
                  <option value='All'>All</option>
                  <option value='Internet Explorer'>Internet Explorer</option>
                  <option value='Firefox'>Firefox</option>
                  <option value='Chrome'>Chrome</option>
                  <option value='Opera'>Opera</option>
                  <option value='Safari'>Safari</option>
                </datalist>
              </label>
            </fieldset>
          </section>

          <section style={{'--c': 0}}>
            <fieldset data-state={nav.state} data-error={actionData?.error}>
              <legend>checks/radios</legend>

              <div>
                <label>
                  red: <input name='rgb' type='checkbox' value='red' />
                </label>
                <label>
                  green:{' '}
                  <input
                    name='rgb'
                    defaultChecked={true}
                    type='checkbox'
                    value='green'
                  />
                </label>
                <label>
                  blue: <input name='rgb' type='checkbox' value='blue' />
                </label>
              </div>

              <div>
                <label>
                  uno: <input name='radio' type='radio' value='uno' />
                </label>
                <label>
                  dos: <input name='radio' type='radio' value='dos' />
                </label>
                <label>
                  tres:{' '}
                  <input
                    name='radio'
                    defaultChecked={true}
                    type='radio'
                    value='tres'
                  />
                </label>
              </div>
            </fieldset>
          </section>

          <section style={{'--c': 0}}>
            <fieldset data-state={nav.state} data-error={actionData?.error}>
              <legend>dates</legend>

              <label>
                date
                <input name='date' type='date' defaultValue={'1969-12-31'} />
              </label>

              <label>
                datetime-local
                <input
                  name='datetime-local'
                  type='datetime-local'
                  defaultValue={'1969-12-31T23:59'}
                />
              </label>

              <label>
                month
                <input name='month' type='month' defaultValue={'1969-11'} />
              </label>

              <label>
                time
                <input name='time' type='time' defaultValue={'21:11'} />
              </label>

              <label>
                week
                <input name='week' type='week' defaultValue={'1969-W18'} />
              </label>
            </fieldset>
          </section>

          <section style={{'--c': 0}}>
            <fieldset data-state={nav.state} data-error={actionData?.error}>
              <legend>buttons</legend>

              <div>
                <button name='action' value='submit' type='submit'>
                  submit
                </button>
              </div>
            </fieldset>
          </section>
        </Form>

        <pre style={{'--c': 0}} data-state={nav.state}>
          {JSON.stringify(actionData, null, 2)}
        </pre>
      </section>
    </>
  )
})

export {
  action,
  Z as default
}
