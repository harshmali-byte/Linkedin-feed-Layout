import { Card, CardContent, Typography, Stack } from '@mui/material'

export default function RightSidebar() {
  return (
    <Stack spacing={2}>
      <Card>
        <CardContent>
          <Typography variant="h6">Trending</Typography>
          <Typography variant="body2">
            #React #NextJS #MUI
          </Typography>
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6">Suggestions</Typography>
          <Typography variant="body2">
            Follow developers you know
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  )
}
