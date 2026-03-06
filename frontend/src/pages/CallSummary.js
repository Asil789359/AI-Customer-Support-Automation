import React, { useState } from 'react';
import { Box, Button, TextField, Paper, Card, CardContent, Typography, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { callSummaryService } from '../services/api';

const CallSummary = () => {
  const [summaries, setSummaries] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyzeTranscript = async () => {
    if (!transcript.trim()) return;

    setLoading(true);
    try {
      const response = await callSummaryService.analyzeTranscript(transcript);
      setAnalysisResult(response.data);
      
      // Also create a summary record
      const summaryData = {
        call_transcript: transcript,
        duration_seconds: null,
      };
      const summaryResponse = await callSummaryService.createSummary(summaryData);
      setSummaries([...summaries, summaryResponse.data]);
      setTranscript('');
      setOpenDialog(false);
    } catch (error) {
      console.error('Error analyzing transcript:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Typography variant="h4">Call Summarization</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
        >
          Analyze Call
        </Button>
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
        {summaries.map((summary) => (
          <Card key={summary.id}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Summary {summary.id}
              </Typography>
              <Typography variant="body2" color="textSecondary">
                {summary.summary}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {summaries.length === 0 && (
        <Typography color="textSecondary" align="center" sx={{ marginTop: '40px' }}>
          No call summaries yet. Analyze a call transcript to get started.
        </Typography>
      )}

      {analysisResult && (
        <Paper sx={{ marginTop: '24px', padding: '16px' }}>
          <Typography variant="h6" gutterBottom>
            Analysis Result
          </Typography>
          <Box sx={{ marginTop: '16px' }}>
            <Typography variant="subtitle2" gutterBottom>
              Summary:
            </Typography>
            <Typography variant="body2">{analysisResult.summary}</Typography>
          </Box>
          <Box sx={{ marginTop: '16px' }}>
            <Typography variant="subtitle2" gutterBottom>
              Key Points:
            </Typography>
            <Typography variant="body2">{JSON.stringify(analysisResult.key_points, null, 2)}</Typography>
          </Box>
          <Box sx={{ marginTop: '16px' }}>
            <Typography variant="subtitle2" gutterBottom>
              Action Items:
            </Typography>
            <Typography variant="body2">{JSON.stringify(analysisResult.action_items, null, 2)}</Typography>
          </Box>
          <Box sx={{ marginTop: '16px' }}>
            <Typography variant="subtitle2" gutterBottom>
              Sentiment: {analysisResult.sentiment}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Upload Transcript Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Analyze Call Transcript</DialogTitle>
        <DialogContent sx={{ paddingTop: '16px' }}>
          <TextField
            fullWidth
            label="Paste call transcript"
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            multiline
            rows={8}
            placeholder="Paste the call transcript here..."
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleAnalyzeTranscript} variant="contained" disabled={loading || !transcript.trim()}>
            Analyze
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CallSummary;
