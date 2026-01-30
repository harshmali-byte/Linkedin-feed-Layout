import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'

type Props = {
  left: React.ReactNode
  center: React.ReactNode
  right: React.ReactNode
}

export default function ThreeColumnLayout({ left, center, right }: Props) {
  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Grid container spacing={2}>
        <Grid
          size={{ xs: 12, md: 3 }}
          sx={{ display: { xs: 'none', md: 'block' } }}
        >
          {left}
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          {center}
        </Grid>

        <Grid
          size={{ xs: 12, md: 3 }}
          sx={{ display: { xs: 'none', md: 'block' } }}
        >
          {right}
        </Grid>
      </Grid>
    </Container>
  )
}
