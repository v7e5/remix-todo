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
      },
      {
        file: 'routes/login.jsx',
        path: '/login'
      },
      {
        file: 'routes/logout.jsx',
        path: '/logout'
      },
      {
        file: 'routes/auth.jsx',
        children: [
          {
            file: 'routes/profile.jsx',
            path: '/profile'
          },
          {
            file: 'routes/category/route.jsx',
            path: '/category',
            children: [
              {
                file: 'routes/category/index.jsx',
                index: true
              },
              {
                file: 'routes/category/add.jsx',
                path: '/category/add'
              },
              {
                file: 'routes/category/edit.jsx',
                path: '/category/edit/:id'
              },
              {
                file: 'routes/category/del.jsx',
                path: '/category/del/:id'
              }
            ]
          },
          {
            file: 'routes/todos/route.jsx',
            path: '/todos',
            children: [
              {
                file: 'routes/todos/index.jsx',
                index: true
              }
            ]
          }
        ]
      }
    ]
  }
]

export {
  routes as default
}
