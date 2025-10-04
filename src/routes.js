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
      },
      {
        file: 'routes/cg.jsx',
        path: '/cg'
      },
      {
        file: 'routes/img.jsx',
        path: '/img'
      },
      {
        file: 'routes/pdf.jsx',
        path: '/pdf'
      }
    ]
  }
]

export {
  routes as default
}
