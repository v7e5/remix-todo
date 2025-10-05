#!/usr/bin/node

import {readFileSync, writeFileSync} from 'node:fs'
const cl = console.log
const cmp = new Intl.Collator('en-US').compare
const wl = s => process.stdout.write(s.toString())
const jq = (o, n = 2) => JSON.stringify(o, null, n)
const qj = JSON.parse


;(() => {
  cl(
    jq(Array.from({length: 11}, (v, i) => btoa(Math.random())))
  )
})()
