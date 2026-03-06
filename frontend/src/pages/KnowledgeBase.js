import React, { useState } from 'react';
import { Box, Button, TextField, Paper, List, ListItem, ListItemText, ListItemIcon, Typography, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import ArticleIcon from '@mui/icons-material/Article';
import { knowledgeBaseService } from '../services/api';

const KnowledgeBase = () => {
  const [articles, setArticles] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '', category: '', tags: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateArticle = async () => {
    if (!formData.title || !formData.content) return;

    setLoading(true);
    try {
      const response = await knowledgeBaseService.createArticle(formData);
      setArticles([...articles, response.data]);
      setFormData({ title: '', content: '', category: '', tags: '' });
      setOpenDialog(false);
    } catch (error) {
      console.error('Error creating article:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    try {
      const response = await knowledgeBaseService.searchArticles(searchQuery);
      setSearchResults(response.data.results);
    } catch (error) {
      console.error('Error searching articles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', gap: '16px' }}>
        <Typography variant="h4">Knowledge Base</Typography>
        <Box sx={{ display: 'flex', gap: '8px' }}>
          <Button
            variant="outlined"
            startIcon={<SearchIcon />}
            onClick={() => setSearchOpen(true)}
          >
            Search
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
          >
            Add Article
          </Button>
        </Box>
      </Box>

      <List>
        {articles.map((article) => (
          <Paper key={article.id} sx={{ marginBottom: '16px' }}>
            <ListItem>
              <ListItemIcon>
                <ArticleIcon />
              </ListItemIcon>
              <ListItemText
                primary={article.title}
                secondary={article.category ? `Category: ${article.category}` : 'Uncategorized'}
              />
            </ListItem>
          </Paper>
        ))}
      </List>

      {articles.length === 0 && (
        <Typography color="textSecondary" align="center" sx={{ marginTop: '40px' }}>
          No articles yet. Create your first article to get started.
        </Typography>
      )}

      {/* Create Article Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Article</DialogTitle>
        <DialogContent sx={{ paddingTop: '16px' }}>
          <TextField
            fullWidth
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Content"
            name="content"
            value={formData.content}
            onChange={handleInputChange}
            multiline
            rows={6}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Tags (comma-separated)"
            name="tags"
            value={formData.tags}
            onChange={handleInputChange}
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button onClick={handleCreateArticle} variant="contained" disabled={loading}>
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Search Dialog */}
      <Dialog open={searchOpen} onClose={() => setSearchOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Search Articles</DialogTitle>
        <DialogContent sx={{ paddingTop: '16px' }}>
          <TextField
            fullWidth
            label="Search query"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSearchOpen(false)}>Close</Button>
          <Button onClick={handleSearch} variant="contained" disabled={loading}>
            Search
          </Button>
        </DialogActions>
      </Dialog>

      {searchResults.length > 0 && (
        <Box sx={{ marginTop: '24px' }}>
          <Typography variant="h6">Search Results</Typography>
          <List>
            {searchResults.map((result) => (
              <Paper key={result.id} sx={{ marginBottom: '16px', marginTop: '8px' }}>
                <ListItem>
                  <ListItemText primary={result.title} secondary={result.category} />
                </ListItem>
              </Paper>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );
};

export default KnowledgeBase;
