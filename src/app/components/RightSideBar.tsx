import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

const topStories = [
  { title: 'Bharat Taxi begins operations', meta: '2h ago · 10,663 readers' },
  { title: 'Firms to hire thousands', meta: '2h ago · 737 readers' },
  { title: 'Claude tool hits IT stocks', meta: '2h ago · 472 readers' },
  { title: 'Chipmakers rethink their plans', meta: '19h ago · 244 readers' },
  { title: 'Banks set for an overhaul', meta: '2h ago · 205 readers' },
]

const puzzles = [
  { title: 'Zip #325', meta: '651 connections played' },
  { title: 'Mini Sudoku #178', meta: '215 connections played' },
  { title: 'Tango #486', meta: '159 connections played' },
  { title: 'Queens #646', meta: '185 connections played' },
]

export default function RightSidebar() {
  return (
    <Stack spacing={2} sx={{ position: 'sticky', top: 80 }}>
      <Card>
        <CardContent>
          <Typography variant="subtitle1" fontWeight={600}>
            LinkedIn News
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Top stories
          </Typography>
          <List dense>
            {topStories.map(item => (
              <ListItemButton key={item.title}>
                <ListItemText
                  primary={item.title}
                  secondary={item.meta}
                  primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                  secondaryTypographyProps={{ variant: 'caption' }}
                />
              </ListItemButton>
            ))}
          </List>
          <Button variant="text" size="small">
            Show more
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="body2" fontWeight={600}>
            Today’s puzzles
          </Typography>
          <List dense>
            {puzzles.map(item => (
              <ListItemButton key={item.title}>
                <ListItemText
                  primary={item.title}
                  secondary={item.meta}
                  primaryTypographyProps={{ variant: 'body2', fontWeight: 600 }}
                  secondaryTypographyProps={{ variant: 'caption' }}
                />
              </ListItemButton>
            ))}
          </List>
          <Button variant="text" size="small">
            Show more
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardMedia
          component="img"
          image="/dummy/ad-tile.svg"
          alt="Sponsored"
        />
        <CardContent>
          <Typography variant="body2" fontWeight={600}>
            Sponsored
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Build your professional brand with consistent posting.
          </Typography>
          <Button variant="text" size="small" sx={{ mt: 1 }}>
            Learn more
          </Button>
        </CardContent>
      </Card>
    </Stack>
  )
}
