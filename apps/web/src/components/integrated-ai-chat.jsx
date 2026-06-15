import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useAnimatedText } from '@/hooks/use-animated-text';
import { useIntegratedAi } from '@/hooks/use-integrated-ai';
import { MessageCircle, X, Minus, Maximize2, Send, Paperclip } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MAX_IMAGES = 10;
const MAX_IMAGE_SIZE = 20 * 1024 * 1024;
const VALID_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const getImageKey = file => `${file.name}:${file.size}:${file.lastModified}`;

export default function IntegratedAiChat() {
	const [isOpen, setIsOpen] = useState(false);
	const [isMinimized, setIsMinimized] = useState(false);
	const [input, setInput] = useState('');
	const [selectedImages, setSelectedImages] = useState([]);
	const { messages, isStreaming, isLoadingHistory, sendMessage, clearMessages } = useIntegratedAi();
	const messagesEndRef = useRef(null);
	const fileInputRef = useRef(null);

	const imagePreviews = useMemo(() => selectedImages.map(file => ({
		key: getImageKey(file),
		file,
		url: URL.createObjectURL(file),
	})), [selectedImages]);

	useEffect(() => () => {
		imagePreviews.forEach(preview => URL.revokeObjectURL(preview.url));
	}, [imagePreviews]);

	const lastMessage = messages[messages.length - 1];
	const isLastMessageStreaming = isStreaming && lastMessage?.role === 'assistant';
	const animatedText = useAnimatedText(isLastMessageStreaming ? lastMessage.content : '');

	useEffect(() => {
		const scrollToBottom = () => {
			if (messagesEndRef.current && !isMinimized) {
				messagesEndRef.current.scrollIntoView({
					behavior: 'smooth',
					block: 'end',
				});
			}
		};
		scrollToBottom();
	}, [messages, isMinimized, animatedText]);

	const handleSubmit = useCallback((e) => {
		e.preventDefault();
		const trimmed = input.trim();
		if ((!trimmed && selectedImages.length === 0) || isStreaming) return;

		setInput('');
		sendMessage(trimmed, selectedImages);
		setSelectedImages([]);
	}, [input, selectedImages, isStreaming, sendMessage]);

	const handleImageSelect = useCallback((e) => {
		const files = Array.from(e.target.files || []);
		const validFiles = files.filter(file => VALID_IMAGE_TYPES.includes(file.type) && file.size <= MAX_IMAGE_SIZE);

		setSelectedImages((prev) => {
			const uniqueFilesMap = new Map(prev.map(file => [getImageKey(file), file]));
			validFiles.forEach(file => uniqueFilesMap.set(getImageKey(file), file));
			return Array.from(uniqueFilesMap.values()).slice(0, MAX_IMAGES);
		});

		if (fileInputRef.current) fileInputRef.current.value = '';
	}, []);

	const removeImage = useCallback((index) => {
		setSelectedImages(prev => prev.filter((_, i) => i !== index));
	}, []);

	if (!isOpen) {
		return (
			<Button 
				onClick={() => { setIsOpen(true); setIsMinimized(false); }}
				className="h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-2xl hover:bg-primary/90 hover:scale-105 transition-all duration-300"
			>
				<MessageCircle className="h-6 w-6" />
			</Button>
		);
	}

	return (
		<div className={`flex flex-col bg-card border shadow-2xl transition-all duration-300 overflow-hidden ${
			isMinimized ? 'h-14 w-[300px] rounded-t-xl' : 'h-[600px] w-[380px] max-h-[85vh] sm:w-[400px] rounded-2xl'
		}`}>
			{/* Header */}
			<div className="flex items-center justify-between bg-secondary text-secondary-foreground p-3 px-4 shadow-md z-10">
				<div className="flex items-center gap-3">
					<div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
						<img src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/e4b18afcdd7980ef1b1e31c3c3e77936.jpg" alt="AI" className="h-5 w-5 object-contain rounded-sm mix-blend-luminosity opacity-80" />
					</div>
					<div>
						<h2 className="text-sm font-serif font-semibold tracking-wide text-primary">GEMPORIUMALL AI</h2>
						<p className="text-[10px] text-secondary-foreground/70 uppercase tracking-wider">Concierge</p>
					</div>
				</div>
				<div className="flex items-center gap-1">
					<Button variant="ghost" size="icon" className="h-8 w-8 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-primary" onClick={() => setIsMinimized(!isMinimized)}>
						{isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minus className="h-4 w-4" />}
					</Button>
					<Button variant="ghost" size="icon" className="h-8 w-8 text-secondary-foreground hover:bg-secondary-foreground/10 hover:text-destructive" onClick={() => setIsOpen(false)}>
						<X className="h-4 w-4" />
					</Button>
				</div>
			</div>

			{!isMinimized && (
				<>
					{/* Messages Area */}
					<div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30">
						{isLoadingHistory && (
							<div className="text-center text-xs text-muted-foreground py-4 font-medium uppercase tracking-wider">Loading history...</div>
						)}
						{messages.length === 0 && !isLoadingHistory && (
							<div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-3">
								<MessageCircle className="h-10 w-10 text-primary" />
								<p className="text-sm font-serif">Welcome to Gemporiumall.<br/>How may I assist you today?</p>
							</div>
						)}
						
						{messages.map((msg, i) => {
							const isLastStreamingMessage = isStreaming && i === messages.length - 1 && msg.role === 'assistant';
							const displayContent = isLastStreamingMessage ? animatedText : msg.content;
							const isUser = msg.role === 'user';

							return (
								<div key={i} className={`flex ${isUser ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
									{!isUser && (
										<div className="h-6 w-6 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center mr-2 mt-1 border border-primary/20">
											<img src="https://horizons-cdn.hostinger.com/a049ccb7-1579-4774-8370-9c89aa6c7020/e4b18afcdd7980ef1b1e31c3c3e77936.jpg" alt="AI" className="h-3.5 w-3.5 object-contain opacity-70" />
										</div>
									)}
									<div className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm shadow-sm ${
										isUser 
											? 'bg-secondary text-secondary-foreground rounded-tr-sm' 
											: 'bg-card text-card-foreground border border-primary/10 rounded-tl-sm'
									}`}>
										<p className="whitespace-pre-wrap leading-relaxed">{displayContent}</p>
										{msg.images?.map((url, j) => (
											<img key={j} src={url} alt="Generated design" className="mt-3 rounded-lg w-full object-cover shadow-sm border border-border/50" />
										))}
										{msg.role === 'assistant' && isStreaming && i === messages.length - 1 && !msg.content && (
											<div className="flex space-x-1 mt-1">
												<span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" />
												<span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce delay-75" />
												<span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce delay-150" />
											</div>
										)}
									</div>
								</div>
							);
						})}
						<div ref={messagesEndRef} />
					</div>

					{/* Input Area */}
					<div className="p-3 bg-card border-t shadow-[0_-4px_15px_-3px_rgba(0,0,0,0.05)] z-10">
						{messages.length > 0 && (
							<div className="flex justify-center mb-2">
								<button onClick={clearMessages} disabled={isStreaming} className="text-[10px] uppercase tracking-wider text-muted-foreground hover:text-primary transition-colors disabled:opacity-50">
									Clear Conversation
								</button>
							</div>
						)}
						
						{selectedImages.length > 0 && (
							<div className="mb-3 flex gap-2 flex-wrap px-1">
								{imagePreviews.map(({ key, file, url }, index) => (
									<div key={key} className="relative group">
										<img src={url} alt={file.name} className="w-12 h-12 object-cover rounded-md border border-primary/30" />
										<button type="button" onClick={() => removeImage(index)} className="absolute -top-1.5 -right-1.5 bg-destructive text-destructive-foreground rounded-full w-4 h-4 flex items-center justify-center text-[10px] hover:bg-destructive/90 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
											×
										</button>
									</div>
								))}
							</div>
						)}
						
						<form onSubmit={handleSubmit} className="flex items-center gap-2 bg-muted/50 rounded-full p-1 border border-border/50 focus-within:border-primary/50 focus-within:bg-card transition-all">
							<input
								ref={fileInputRef}
								type="file"
								accept={VALID_IMAGE_TYPES.join(',')}
								multiple
								onChange={handleImageSelect}
								className="hidden"
								disabled={isStreaming || isLoadingHistory}
							/>
							<Button
								type="button"
								variant="ghost"
								size="icon"
								onClick={() => fileInputRef.current?.click()}
								className="rounded-full h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
								disabled={isStreaming || isLoadingHistory || selectedImages.length >= MAX_IMAGES}
								title="Attach image"
							>
								<Paperclip className="h-4 w-4" />
							</Button>
							
							<input
								type="text"
								value={input}
								onChange={e => setInput(e.target.value)}
								placeholder="Type your message..."
								className="flex-1 bg-transparent border-none px-2 py-2 text-sm focus:outline-none focus:ring-0 text-foreground placeholder:text-muted-foreground/70"
								disabled={isStreaming || isLoadingHistory}
							/>
							
							<Button
								type="submit"
								size="icon"
								disabled={isStreaming || (!input.trim() && selectedImages.length === 0)}
								className="rounded-full h-8 w-8 bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 shadow-sm"
							>
								<Send className="h-4 w-4" />
							</Button>
						</form>
					</div>
				</>
			)}
		</div>
	);
}