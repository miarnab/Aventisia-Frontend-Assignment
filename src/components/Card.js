import React from 'react';

export default function Card() {
    const cards = Array(6).fill({
        title: 'Test',
        description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        creation: 'Created On: 14/07/2025',
    });
    return (
        <div className="flex items-center justify-center gap-4 w-full">
            <div className="grid grid-cols-3 gap-6 w-full">
                {cards.map((card, index) => (
                    <div className="relative bg-neutral-primary-soft w-full max-w-none p-6 border border-default rounded-base shadow-xs" key={index}>
                        <button className="absolute top-3 right-3 flex flex-col items-center justify-center gap-1 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700">
                            <span className="w-1 h-1 bg-black dark:bg-white rounded-full"></span>
                            <span className="w-1 h-1 bg-black dark:bg-white rounded-full"></span>
                            <span className="w-1 h-1 bg-black dark:bg-white rounded-full"></span>
                        </button>
                        <h4 className="text-2xl font-bold mb-6">{card.title}</h4>
                        <p>{card.description}</p>
                        <br/>
                        <hr/>
                        <br/>
                        <p className="text-sm text-gray-500">{card.creation}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

                            
