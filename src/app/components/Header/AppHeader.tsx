'use client'

import * as React from 'react'
import AppBar from '@mui/material/AppBar'
import Avatar from '@mui/material/Avatar'
import Badge from '@mui/material/Badge'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Toolbar from '@mui/material/Toolbar'
import Tooltip from '@mui/material/Tooltip'
import Typography from '@mui/material/Typography'

import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined'
import HomeIcon from '@mui/icons-material/Home'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import MessageIcon from '@mui/icons-material/Message'
import NotificationsIcon from '@mui/icons-material/Notifications'
import PeopleIcon from '@mui/icons-material/People'
import SearchIcon from '@mui/icons-material/Search'
import WorkIcon from '@mui/icons-material/Work'

export default function AppHeader() {
  return (
    <AppBar position="sticky">
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 2 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ flex: 1 }}>
            <LinkedInIcon fontSize="large" />

            <Box sx={{ width: { xs: '100%', sm: 420 } }}>
              <TextField
                fullWidth
                size="small"
                placeholder="Search"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon fontSize="small" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
          </Stack>

          <Stack
            direction="row"
            spacing={0.5}
            alignItems="center"
            sx={{ display: { xs: 'none', md: 'flex' } }}
          >
            <Tooltip title="Home">
              <IconButton color="inherit">
                <HomeIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="My Network">
              <IconButton color="inherit">
                <PeopleIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Jobs">
              <IconButton color="inherit">
                <WorkIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Messaging">
              <IconButton color="inherit">
                <MessageIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Notifications">
              <IconButton color="inherit">
                <Badge badgeContent={5} color="error">
                  <NotificationsIcon />
                </Badge>
              </IconButton>
            </Tooltip>
            <Tooltip title="Me">
              <IconButton color="inherit" sx={{ ml: 0.5 }}>
                <Avatar
                  src="/dummy/avatar-h.svg"
                  imgProps={{ alt: 'Harsh Mali' }}
                  sx={{ width: 28, height: 28 }}
                >
                  H
                </Avatar>
              </IconButton>
            </Tooltip>
            <Box sx={{ mx: 1 }}>
              <Typography variant="body2" sx={{ opacity: 0.9 }}>
                |
              </Typography>
            </Box>
            <Tooltip title="For Business">
              <IconButton color="inherit">
                <ArticleOutlinedIcon />
              </IconButton>
            </Tooltip>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  )
}

