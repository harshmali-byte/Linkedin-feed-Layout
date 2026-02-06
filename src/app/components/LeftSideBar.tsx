import Avatar from '@mui/material/Avatar'
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Divider from '@mui/material/Divider'
import List from '@mui/material/List'
import ListItemButton from '@mui/material/ListItemButton'
import ListItem from '@mui/material/ListItem'
import ListItemText from '@mui/material/ListItemText'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'

export default function LeftSidebar() {
  return (
    <Stack spacing={2} sx={{ position: 'sticky', top: 80 }}>
      <Card>
        <CardMedia
          component="img"
          height="72"
          image="/dummy/cover-profile.svg"
          alt="Profile cover"
        />
        <CardContent>
          <Stack spacing={2}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: -5 }}>
              <Avatar
                src="/dummy/avatar-h.svg"
                imgProps={{ alt: 'Harsh Mali' }}
                sx={{ width: 72, height: 72 }}
              >
                H
              </Avatar>
            </Box>
            <Stack spacing={0.5} alignItems="center">
              <Typography variant="subtitle1" fontWeight={600}>
                Harsh Mali
              </Typography>
              <Typography variant="body2" color="text.secondary" align="center">
                Full Stack Developer · Next.js · React · MUI
              </Typography>
            </Stack>

            <Divider />

            <List dense disablePadding>
              <ListItem disableGutters>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 1,
                  }}
                >
                  <Typography variant="body2">Profile viewers</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    332
                  </Typography>
                </Box>
              </ListItem>
              <ListItem disableGutters>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 1,
                  }}
                >
                  <Typography variant="body2">Post impressions</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    1,206
                  </Typography>
                </Box>
              </ListItem>
              <ListItem disableGutters>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 1,
                  }}
                >
                  <Typography variant="body2">Connections</Typography>
                  <Typography variant="body2" fontWeight={600}>
                    516
                  </Typography>
                </Box>
              </ListItem>
            </List>
          </Stack>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Stack spacing={1}>
            <Typography variant="subtitle1" fontWeight={600}>
              Recent
            </Typography>
            <List dense disablePadding>
              <ListItemButton>
                <ListItemText primary="Saved items" />
              </ListItemButton>
              <ListItemButton>
                <ListItemText primary="Groups" />
              </ListItemButton>
              <ListItemButton>
                <ListItemText primary="Events" />
              </ListItemButton>
              <ListItemButton>
                <ListItemText primary="Followed hashtags" />
              </ListItemButton>
            </List>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  )
}
