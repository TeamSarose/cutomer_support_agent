import ChatBot from "./components/ChatBot";

/**
 * Main Page Component
 * 
 * This is the home page of the Customer Support Chatbot application.
 * It displays the chatbot interface for handling e-commerce customer queries.
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/50 border border-blue-100 text-blue-700 text-xs font-bold tracking-wider uppercase mb-6 shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            AI-Powered Support Agent
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            E-Commerce <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-indigo-600">Customer Support</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Instant answers for your shopping needs. Ask about <span className="font-medium text-gray-900">Order Status</span>, <span className="font-medium text-gray-900">Returns</span>, <span className="font-medium text-gray-900">Shipping</span> & <span className="font-medium text-gray-900">More</span>.
          </p>
        </header>

        {/* Chatbot Component */}
        <ChatBot />

        {/* Info Section */}
        <div className="mt-12">
          <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">Try asking these questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:border-blue-300 hover:shadow-md transition-all duration-200 group">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3.251l4.135 4.306m0 0l-4.135 4.306m4.135-4.306H3.75" />
                  </svg>
                </span>
                <h4 className="font-medium text-gray-900">Products</h4>
              </div>
              <p className="text-blue-600 font-medium text-sm">"What products do you sell?"</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:border-indigo-300 hover:shadow-md transition-all duration-200 group">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                  </svg>
                </span>
                <h4 className="font-medium text-gray-900">Order Tracking</h4>
              </div>
              <p className="text-indigo-600 font-medium text-sm">"Where is my order ORD-998877?"</p>
            </div>

            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 hover:border-purple-300 hover:shadow-md transition-all duration-200 group">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
                  </svg>
                </span>
                <h4 className="font-medium text-gray-900">Policies</h4>
              </div>
              <p className="text-purple-600 font-medium text-sm">"What is your return policy?"</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm pb-4">
          <p>Rahfath Sarose an Undergraduate Software Engineer at Open University of Srilanka</p>
        </footer>
      </div>
    </div>
  );
}
