//console.log("Hello, World!");
require('dotenv').config()
const express = require('express')
const app = express()





const port = 4000


const githubData={
    
  "login": "Vasu3759",
  "id": 180296020,
  "node_id": "U_kgDOCr8ZVA",
  "avatar_url": "https://avatars.githubusercontent.com/u/180296020?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Vasu3759",
  "html_url": "https://github.com/Vasu3759",
  "followers_url": "https://api.github.com/users/Vasu3759/followers",
  "following_url": "https://api.github.com/users/Vasu3759/following{/other_user}",
  "gists_url": "https://api.github.com/users/Vasu3759/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Vasu3759/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Vasu3759/subscriptions",
  "organizations_url": "https://api.github.com/users/Vasu3759/orgs",
  "repos_url": "https://api.github.com/users/Vasu3759/repos",
  "events_url": "https://api.github.com/users/Vasu3759/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Vasu3759/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "VASUDEV BANSAL",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 1,
  "public_gists": 0,
  "followers": 0,
  "following": 1,
  "created_at": "2024-09-03T12:49:43Z",
  "updated_at": "2025-08-09T15:25:41Z"

}

app.get('/', (req, res) => {
  res.send('Hello World!')
})



app.get('/twitter',(req,res) => {
  res.send('VASUDEV.com')
})

app.get('/login',(req,res) => {
  res.send('<h1>please login at chai and code </h1>')
})

app.get('/youtube',(req,res) => {
  res.send('<h2>chai aur code</h2>')
})


// app.get('/github', (req, res) => {
//       res.send()

// })

app.get('/github',(req,res) => {
        res.json(githubData)

})


app.listen(process.env.PORT, () => {
     console.log(`Example app listening on port ${port}`)
})
