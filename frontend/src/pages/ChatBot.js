import React, { useState } from 'react';
import { Box, TextField, Button, Paper, Typography } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import { chatbotService } from '../services/api';

const ChatMessage = ({ message, isUser }) => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: isUser ? 'flex-end' : 'flex-start',
      marginBottom: '16px',
    }}
  >
    <Paper
      sx={{
        maxWidth: '60%',
        padding: '12px 16px',
        backgroundColor: isUser ? '#1976d2' : '#e0e0e0',
        color: isUser ? 'white' : 'black',
        borderRadius: '8px',
      }}
    >
      <Typography variant="body2">{message.content}</Typography>
    </Paper>
  </Box>
);

const ChatBot = () => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    setMessages([...messages, { content: inputValue, isUser: true }]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await chatbotService.sendMessage(inputValue);
      setMessages((prev) => [
        ...prev,
        { content: response.data.response, isUser: false },
      ]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages((prev) => [
        ...prev,
        { content: 'Error processing message. Please try again.', isUser: false },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        AI ChatBot
      </Typography>

      <Paper
        sx={{
          height: '500px',
          overflow: 'auto',
          padding: '16px',
          marginBottom: '16px',
          backgroundColor: 'white',
        }}
      >
        {messages.length === 0 ? (
          <Typography color="textSecondary" align="center" sx={{ marginTop: '40px' }}>
            Start a conversation with the AI chatbot...
          </Typography>
        ) : (
          messages.map((msg, idx) => (
            <ChatMessage key={idx} message={msg} isUser={msg.isUser} />
          ))
        )}
      </Paper>

      <Box sx={{ display: 'flex', gap: '8px' }}>
        <TextField
          fullWidth
          multiline
          maxRows={3}
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          disabled={loading}
        />
        <Button
          variant="contained"
          endIcon={<SendIcon />}
          onClick={handleSendMessage}
          disabled={loading || !inputValue.trim()}
        >
          Send
        </Button>
      </Box>
    </Box>
  );
};

export default ChatBot;
