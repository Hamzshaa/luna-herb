import { useState } from 'react';
import { Search, Mail, MailOpen, Clock, Reply, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const messages = [
  {
    id: '1',
    name: 'Sarah Mitchell',
    email: 'sarah@example.com',
    subject: 'Question about Moringa Powder',
    message: 'Hi, I was wondering if your moringa powder is suitable for smoothies? Also, what is the recommended daily dosage? Thank you!',
    date: '2024-01-15 10:30 AM',
    read: false,
  },
  {
    id: '2',
    name: 'James Rodriguez',
    email: 'james@example.com',
    subject: 'Shipping to Canada',
    message: 'Do you ship to Canada? If so, what are the shipping costs and estimated delivery times?',
    date: '2024-01-14 3:45 PM',
    read: true,
  },
  {
    id: '3',
    name: 'Emily Chen',
    email: 'emily@example.com',
    subject: 'Bulk Order Inquiry',
    message: 'I own a small health food store and would like to inquire about wholesale pricing for bulk orders. Could you please send me your wholesale catalog?',
    date: '2024-01-14 11:20 AM',
    read: false,
  },
  {
    id: '4',
    name: 'Michael Thompson',
    email: 'michael@example.com',
    subject: 'Product Review Request',
    message: 'I recently purchased your Moringa Capsules and I am very impressed with the quality. Where can I leave a review?',
    date: '2024-01-13 9:15 AM',
    read: true,
  },
];

const AdminMessages = () => {
  const [search, setSearch] = useState('');
  const [selectedMessage, setSelectedMessage] = useState<typeof messages[0] | null>(null);
  const [replyText, setReplyText] = useState('');
  const { toast } = useToast();

  const filteredMessages = messages.filter(
    (m) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.subject.toLowerCase().includes(search.toLowerCase())
  );

  const unreadCount = messages.filter((m) => !m.read).length;

  const handleReply = () => {
    toast({
      title: 'Reply sent!',
      description: `Your reply to ${selectedMessage?.name} has been sent.`,
    });
    setReplyText('');
    setSelectedMessage(null);
  };

  const handleDelete = (id: string) => {
    toast({
      title: 'Message deleted',
      description: 'The message has been removed.',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold">Messages</h1>
          <p className="text-muted-foreground">
            Customer inquiries and contact messages
            {unreadCount > 0 && (
              <Badge className="ml-2 bg-destructive text-destructive-foreground">
                {unreadCount} unread
              </Badge>
            )}
          </p>
        </div>
      </div>

      {/* Search */}
      <Card className="border-border/50">
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search messages..."
              className="pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Messages List */}
      <div className="space-y-3">
        {filteredMessages.map((message) => (
          <Card
            key={message.id}
            className={cn(
              'border-border/50 cursor-pointer transition-all hover:shadow-soft',
              !message.read && 'border-l-4 border-l-primary bg-primary/5'
            )}
            onClick={() => setSelectedMessage(message)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {message.read ? (
                    <MailOpen className="w-5 h-5 text-muted-foreground" />
                  ) : (
                    <Mail className="w-5 h-5 text-primary" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className={cn('font-medium', !message.read && 'font-semibold')}>
                        {message.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">{message.email}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4" />
                      {message.date}
                    </div>
                  </div>
                  <p className={cn('mt-1 font-medium', !message.read && 'text-primary')}>
                    {message.subject}
                  </p>
                  <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                    {message.message}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredMessages.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>No messages found</p>
          </div>
        )}
      </div>

      {/* Message Detail Dialog */}
      <Dialog open={!!selectedMessage} onOpenChange={() => setSelectedMessage(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">{selectedMessage?.subject}</DialogTitle>
          </DialogHeader>
          {selectedMessage && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-4 border-b">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-semibold">
                    {selectedMessage.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{selectedMessage.name}</p>
                  <p className="text-sm text-muted-foreground">{selectedMessage.email}</p>
                </div>
              </div>

              <div className="p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground mb-2">{selectedMessage.date}</p>
                <p className="leading-relaxed">{selectedMessage.message}</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Reply</label>
                <Textarea
                  placeholder="Type your reply..."
                  rows={4}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />
              </div>

              <div className="flex justify-between">
                <Button
                  variant="outline"
                  className="text-destructive"
                  onClick={() => {
                    handleDelete(selectedMessage.id);
                    setSelectedMessage(null);
                  }}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </Button>
                <Button onClick={handleReply} className="btn-golden" disabled={!replyText}>
                  <Reply className="w-4 h-4 mr-2" />
                  Send Reply
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminMessages;
