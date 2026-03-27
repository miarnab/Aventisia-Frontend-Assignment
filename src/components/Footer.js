import React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
export default function Footer() {
    return (
        <footer className="bg-white p-4 mt-8">
            <div className="flex justify-between items-center gap-4">
                <p>6 rows</p>
                <div className="flex items-center gap-4">
                    <p>Rows per page:</p>
                    <select className="border border-gray-300 rounded px-2 py-1 text-sm">
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                        <option value="100">100</option>
                    </select>
                    <div className="w-px h-5 bg-gray-400"></div>
                    <p>page 1 of 1</p>
                    <div className="flex items-center space-x-2">
                        <button className="px-3 py-2 bg-white hover:bg-gray-300 rounded text-sm flex items-center">
                            <ChevronsLeft size={16} />
                        </button>
                        <button className="px-3 py-2 bg-white hover:bg-gray-300 rounded text-sm flex items-center">
                            <ChevronLeft size={16} />
                        </button>
                        <button className="px-3 py-2 bg-white hover:bg-gray-300 rounded text-sm flex items-center">
                            <ChevronRight size={16} />
                        </button>
                        <button className="px-3 py-2 bg-white hover:bg-gray-300 rounded text-sm flex items-center">
                            <ChevronsRight size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
}