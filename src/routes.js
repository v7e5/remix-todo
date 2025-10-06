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
            file: 'routes/user/route.jsx',
            path: '/user',
            children: [
              {
                file: 'routes/user/index.jsx',
                index: true
              },
              {
                file: 'routes/user/add.jsx',
                path: '/user/add'
              },
              {
                file: 'routes/user/del.jsx',
                path: '/user/del/:id'
              }
            ]
          },
          {
            file: 'routes/todo/route.jsx',
            path: '/todo',
            children: [
              {
                file: 'routes/todo/index.jsx',
                index: true
              },
              {
                file: 'routes/todo/add.jsx',
                path: '/todo/add'
              },
              {
                file: 'routes/todo/edit.jsx',
                path: '/todo/edit/:id'
              },
              {
                file: 'routes/todo/del.jsx',
                path: '/todo/del/:id'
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
