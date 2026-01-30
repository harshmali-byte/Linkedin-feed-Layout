import { Card, CardContent, Typography, Stack } from '@mui/material'

export default function LeftSidebar() {
  return (
    <Stack spacing={2}>
      <Card>
        <CardContent>
          <Typography variant="h6">Profile</Typography>
          <Typography variant="body2">
            Senior Software Engineer
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6">Connections</Typography>
          <Typography variant="body2">Grow your network</Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
