import React from 'react';
import { Box, Grid, Paper, Card, CardContent, Typography, LinearProgress } from '@mui/material';
import AssignmentIcon from '@mui/icons-material/Assignment';
import ChatIcon from '@mui/icons-material/Chat';
import DescriptionIcon from '@mui/icons-material/Description';
import CallIcon from '@mui/icons-material/Call';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <Card sx={{
    backgroundColor: color,
    color: '#fff',
  }}>
    <CardContent>
      <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: '12px' }}>
        <Icon sx={{ marginRight: '8px' }} />
        <Typography variant="subtitle2">{label}</Typography>
      </Box>
      <Typography variant="h4">{value}</Typography>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3} sx={{ marginBottom: '24px' }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={AssignmentIcon}
            label="Open Tickets"
            value="12"
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={ChatIcon}
            label="Active Chats"
            value="8"
            color="#388e3c"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={DescriptionIcon}
            label="Knowledge Base"
            value="45"
            color="#f57c00"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            icon={CallIcon}
            label="Call Summaries"
            value="28"
            color="#7b1fa2"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ padding: '16px' }}>
            <Typography variant="h6" gutterBottom>
              Ticket Status Distribution
            </Typography>
            <Box sx={{ marginTop: '16px' }}>
              <Box sx={{ marginBottom: '16px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <Typography variant="body2">Open</Typography>
                  <Typography variant="body2">40%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={40} />
              </Box>
              <Box sx={{ marginBottom: '16px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <Typography variant="body2">In Progress</Typography>
                  <Typography variant="body2">35%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={35} />
              </Box>
              <Box sx={{ marginBottom: '16px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <Typography variant="body2">Resolved</Typography>
                  <Typography variant="body2">25%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={25} />
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ padding: '16px' }}>
            <Typography variant="h6" gutterBottom>
              AI Performance Metrics
            </Typography>
            <Box sx={{ marginTop: '16px' }}>
              <Box sx={{ marginBottom: '16px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <Typography variant="body2">Chat Response Accuracy</Typography>
                  <Typography variant="body2">87%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={87} />
              </Box>
              <Box sx={{ marginBottom: '16px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <Typography variant="body2">Ticket Auto-Resolution</Typography>
                  <Typography variant="body2">72%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={72} />
              </Box>
              <Box sx={{ marginBottom: '16px' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <Typography variant="body2">Response Time</Typography>
                  <Typography variant="body2">94%</Typography>
                </Box>
                <LinearProgress variant="determinate" value={94} />
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
