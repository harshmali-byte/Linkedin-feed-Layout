import { Card, CardContent, Typography, Stack } from '@mui/material'

const posts = [
  { id: 1, author: 'Harsh Mali', content: 'Building scalable React apps 🚀' },
  { id: 2, author: 'Jane Doe', content: 'Next.js + MUI is a great combo!' },
  { id: 3, author: 'John Smith', content: 'Clean component structure matters.' },
  { id: 4, author: 'Emily Clark', content: 'Default MUI theme is underrated.' },
  { id: 5, author: 'Alex Brown', content: 'Responsiveness is about hierarchy, not CSS.' },
  { id: 6, author: 'Sara Wilson', content: 'Grids should support content, not fight it.' },
]

export default function Feed() {
  return (
    <Stack spacing={2}>
      {posts.map(post => (
        <Card key={post.id}>
          <CardContent>
            <Typography variant="subtitle1" fontWeight={600}>
              {post.author}
            </Typography>
            <Typography variant="body2">
              {post.content}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  )
}
