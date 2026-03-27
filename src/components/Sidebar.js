import { Menu, Bot, Book, BrainCircuit, Monitor, Rows4, Zap, MonitorPlay, Shield, BookCheck, Columns4, IdCard, CirclePlus } from "lucide-react";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const Navigate = useNavigate();
  
    return (
    <div className="flex">
    {/* Sidebar */}
      <div
        className={`bg-white text-black h-screen p-4 transition-all duration-300 
        ${open ? "w-64" : "w-16"}`}
      >
        {/* Toggle Button */}
        <button
          onClick={() => setOpen(!open)}
          className="mb-6 p-2 bg-white hover:bg-violet-500 rounded"
        >
          <Menu />
        </button>

        {/* Menu Items */}
        
        <ul className="space-y-4">
          {open && <p>MY PROJECTS</p>}
          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Bot />
            {open && <span>Agents</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <BrainCircuit />
            {open && <span>AI Models</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Book />
            {open && <span>Library</span>}
          </li>
            {open && <p>ORCHESTRATOR</p>}
          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Bot />
            {open && <span>Published</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Monitor />
            {open && <span>Machines</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Rows4 />
            {open && <span>Queues</span>}
          </li>
          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Zap />
            {open && <span>Triggers</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <MonitorPlay />
            {open && <span>Jobs</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <MonitorPlay />
            {open && <span>Execution</span>}
          </li>
          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Shield />
            {open && <span>Vault</span>}
          </li>

          <li onClick={() => Navigate('/knowledge')}  className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <BookCheck />
            {open && <span>Knowledge Base</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <Columns4 />
            {open && <span>Keystore</span>}
          </li>
          {open && <p>ADMIN</p>}
          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <IdCard />
            {open && <span>Tenant</span>}
          </li>

          <li className="flex items-center gap-3 hover:bg-violet-200 p-2 rounded cursor-pointer">
            <CirclePlus />
            {open && <span>Integrations</span>}
          </li>
        </ul>
      </div>
    </div>
  );
}