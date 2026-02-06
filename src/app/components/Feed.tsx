import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardHeader from '@mui/material/CardHeader'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline'
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined'
import MoreHorizIcon from '@mui/icons-material/MoreHoriz'
import RepeatIcon from '@mui/icons-material/Repeat'
import SendIcon from '@mui/icons-material/Send'
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined'
import VideoLibraryOutlinedIcon from '@mui/icons-material/VideoLibraryOutlined'
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'

const posts = [
  {
    id: 1,
    author: 'Vivek Bhaskaran',
    meta: 'Founder & CEO · 1st',
    time: '1h',
    content:
      'Wait... will the QuestionPro valuation go from 5x to 50x because of this?',
    avatarSrc: '/dummy/avatar-v.svg',
    mediaSrc: '/dummy/post-receipt.svg',
    likes: 412,
    comments: 52,
    reposts: 18,
  },
  {
    id: 2,
    author: 'Harsh Mali',
    meta: 'Full Stack Developer · 1st',
    time: '3h',
    content: 'Building scalable React apps with Next.js + MUI.',
    avatarSrc: '/dummy/avatar-h.svg',
    likes: 128,
    comments: 14,
    reposts: 3,
  },
  {
    id: 3,
    author: 'Jane Doe',
    meta: 'Frontend Engineer · 2nd',
    time: '1d',
    content: 'Responsive layout is about hierarchy and constraints.',
    avatarSrc: '/dummy/avatar-j.svg',
    mediaSrc: '/dummy/post-work.svg',
    likes: 923,
    comments: 101,
    reposts: 27,
  },
  {
    id: 4,
    author: 'Sara Wilson',
    meta: 'Product Designer · 2nd',
    time: '2d',
    content:
      'Tiny UX details add up: spacing, hierarchy, and predictable patterns.',
    avatarSrc: '/dummy/avatar-s.svg',
    mediaSrc: '/dummy/post-quote.svg',
    likes: 256,
    comments: 33,
    reposts: 9,
  },
  {
    id: 5,
    author: 'Alex Brown',
    meta: 'Engineering Manager · 3rd',
    time: '3d',
    content:
      'Tip: keep layout concerns separate from UI components. It makes responsiveness much easier.',
    avatarSrc: '/dummy/avatar-a.svg',
    likes: 74,
    comments: 6,
    reposts: 2,
  },
]

export default function Feed() {
  return (
    <Stack spacing={2}>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar src="/dummy/avatar-h.svg" imgProps={{ alt: 'Harsh Mali' }}>
                H
              </Avatar>
              <TextField
                fullWidth
                size="small"
                placeholder="Start a post"
              />
            </Stack>

            <Stack
              direction="row"
              spacing={1}
              justifyContent="space-between"
              sx={{ flexWrap: 'wrap' }}
            >
              <Button startIcon={<VideoLibraryOutlinedIcon />} variant="text">
                Video
              </Button>
              <Button startIcon={<ImageOutlinedIcon />} variant="text">
                Photo
              </Button>
              <Button startIcon={<ArticleOutlinedIcon />} variant="text">
                Write article
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {posts.map(post => (
        <Card key={post.id}>
          <CardHeader
            avatar={
              <Avatar src={post.avatarSrc} imgProps={{ alt: post.author }}>
                {post.author.slice(0, 1)}
              </Avatar>
            }
            action={
              <IconButton aria-label="More">
                <MoreHorizIcon />
              </IconButton>
            }
            title={
              <Typography variant="subtitle1" fontWeight={600}>
                {post.author}
              </Typography>
            }
            subheader={
              <Typography variant="body2" color="text.secondary">
                {post.meta} · {post.time}
              </Typography>
            }
          />
          <CardContent sx={{ pt: 0 }}>
            <Typography variant="body2">{post.content}</Typography>
          </CardContent>

          {post.mediaSrc ? (
            <Box sx={{ px: 2, pb: 2 }}>
              <Box
                component="img"
                src={post.mediaSrc}
                alt="Post media"
                sx={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </Box>
          ) : null}

          <Divider />
          <Box sx={{ px: 2, py: 1 }}>
            <Stack direction="row" justifyContent="space-between" spacing={2}>
              <Typography variant="caption" color="text.secondary">
                {post.likes.toLocaleString()} likes
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {post.comments.toLocaleString()} comments ·{' '}
                {post.reposts.toLocaleString()} reposts
              </Typography>
            </Stack>
          </Box>
          <Divider />
          <CardActions sx={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <Button startIcon={<ThumbUpAltOutlinedIcon />} variant="text">
              Like
            </Button>
            <Button startIcon={<ChatBubbleOutlineIcon />} variant="text">
              Comment
            </Button>
            <Button startIcon={<RepeatIcon />} variant="text">
              Repost
            </Button>
            <Button startIcon={<SendIcon />} variant="text">
              Send
            </Button>
          </CardActions>
        </Card>
      ))}
    </Stack>
  )
}
