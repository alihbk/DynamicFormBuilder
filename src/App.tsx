import { useState, useEffect } from "react";
import { DragDropProvider } from "./components/dnd";
import { FormBuilder } from "./components/builder";
import { FormPreview } from "./components/preview";
import { useFormBuilderStore } from "./store/formBuilderStore";

function App() {
	const [activeTab, setActiveTab] = useState<"builder" | "preview">("builder");
	const loadFromLocalStorage = useFormBuilderStore(
		state => state.loadFromLocalStorage
	);

	// Load saved form on app start
	useEffect(() => {
		loadFromLocalStorage();
	}, [loadFromLocalStorage]);

	return (
		<DragDropProvider>
			<div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
				{/* Clean, Professional Header */}
				<header className="bg-white shadow-sm border-b border-gray-200">
					<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
						<div className="flex justify-between items-center h-16">
							<div className="flex items-center space-x-4">
								{/* Clean Logo */}
								<div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center shadow-sm">
									<svg
										className="w-6 h-6 text-white"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
										/>
									</svg>
								</div>
								<div>
									<h1 className="text-xl font-bold text-gray-900">
										Form Builder
									</h1>
									<p className="text-sm text-gray-500">Sanbuk</p>
								</div>
							</div>

							{/* Clean Tab Navigation */}
							<nav className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
								<button
									onClick={() => setActiveTab("builder")}
									className={`px-6 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
										activeTab === "builder"
											? "bg-white text-gray-900 shadow-sm"
											: "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
									}`}
								>
									🛠️ Builder
								</button>
								<button
									onClick={() => setActiveTab("preview")}
									className={`px-6 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
										activeTab === "preview"
											? "bg-white text-gray-900 shadow-sm"
											: "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
									}`}
								>
									👁️ Preview
								</button>
							</nav>
						</div>
					</div>
				</header>

				{/* Clean Main Content */}
				<main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
					<div className="bg-white rounded-lg shadow-sm border border-gray-200 min-h-[600px]">
						{activeTab === "builder" ? <FormBuilder /> : <FormPreview />}
					</div>
				</main>
			</div>
		</DragDropProvider>
	);
}

export default App;
