import React from "react";
import Sidebar from "./Sidebar";
import { Search, X } from "lucide-react";
import "./Knowledge.css";
import Card from "./Card";
import Footer from "./Footer";

export default function Knowledge() {
    const[open, setOpen] = React.useState(false);

    return (
        <div className="flex">
            <Sidebar />

            {/* Main Content */}
            <div className="inline-block p-4 border-l border-gray-200 w-full">
                <div className="flex items-center justify-between mb-4">
                    <h1 className="text-2xl font-bold">Knowledge Base</h1>
                    <div className="flex items-center space-x-4">
                        <div className="w-full max-w-sm min-w-[200px]">
                            <div className="relative flex items-center">
                                <Search className="absolute left-3 text-slate-400" size={16} />
                                <input
                                    className="w-full bg-transparent placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                                    placeholder="Search..." 
                                />
                            </div>
                        </div>

                        {/* Modal Button */}
                        <button onClick={() => setOpen(true)} className="bg-violet-500 hover:bg-violet-700 text-white font-bold py-2 px-4 rounded w-40 whitespace-nowrap">
                            + Create New
                        </button>

                        {/* Overlay */}
                        <div
                            className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
                            open ? "opacity-100 visible" : "opacity-0 invisible"
                            }`}
                            onClick={() => setOpen(false)}
                        />

                        {/* Sliding Panel */}
                        <div
                            className={`fixed top-0 right-0 h-full w-160 bg-white shadow-lg z-50 transform transition-transform duration-300 ${
                            open ? "translate-x-0" : "translate-x-full"
                            }`}
                        >
                            <div className="p-6 relative">
                                <button
                                    onClick={() => setOpen(false)}
                                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
                                >
                                    <X size={24} />
                                </button>
                            <h4 className="text-gray-700 text-2xl font-bold mb-4">
                                Create New Knowledge Base</h4>
                                <p className="text-sm text-gray-500 mt-1">Best for quick answers from documents, websites and text files.</p>
                                <label className="block mt-4 mb-1 text-sm font-medium text-gray-700">Name (Cannot be edited later)<span className="text-red-500">*</span></label>
                                <input type="text" className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Name" />
                                <label className="block mt-4 mb-1 text-sm font-medium text-gray-700">Description</label>
                                <textarea type="text" className="w-full h-32 border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-violet-500" placeholder="Description" />
                                <label className="block mt-4 mb-1 text-sm font-medium text-gray-700">Vector Store<span className="text-red-500">*</span></label>
                                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                    <option value="">Qdrant</option>
                                    <option value="faiss">FAISS</option>
                                    <option value="chroma">Chroma</option>
                                </select>
                                <label className="block mt-4 mb-1 text-sm font-medium text-gray-700">LLM Embedding Model<span className="text-red-500">*</span></label>
                                <select className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500">
                                    <option value="">text-embedding-ada-002</option>
                                    <option value="001">text-embedding-ada-001</option>
                                    <option value="003">text-embedding-ada-003</option>
                                </select>
                                <button className="mt-6 w-full bg-violet-500 hover:bg-violet-700 text-white font-bold py-2 px-4 rounded">
                                    Create
                                </button>
                            
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center border border-gray-200 rounded-lg p-4">
                    <Card />
                </div>
                <Footer/>
                
            </div>
        </div>

    );
}