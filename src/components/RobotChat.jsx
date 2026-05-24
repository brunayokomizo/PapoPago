import { Bot } from 'lucide-react';
import './RobotChat.css';

export function RobotChat() {
    return (
        <div className="robot-container">
            <div className="robot-circle">
                {}
                <Bot size={32} color="#000000" />
            </div>
        </div>
    );
}