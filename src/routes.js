const routes = [
  {
    file: 'layout.jsx',
    children: [
      {
        file: 'routes/index.jsx',
        index: true
      },
      {
        file: 'routes/ks.jsx',
        path: '/ks'
      },
      {
        file: 'routes/collatz.jsx',
        path: '/collatz'
      },
      {
        file: 'routes/env.jsx',
        path: '/env'
      },
      {
        file: 'routes/now.jsx',
        path: '/now'
      },
      {
        file: 'routes/ecco.jsx',
        path: '/ecco'
      }
    ]
  }
]

export {
  routes as default
}
