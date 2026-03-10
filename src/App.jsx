
function App() {
 return (
 <div className="min-h-screen bg-gray-100 p-8">

 <h1 className="text-3xl font-bold text-center mb-8">
 Tailwind Learning Cards
 </h1>

 <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-5">

 {/* Card 1 */}
 <div className="bg-white p-6 rounded-lg shadow border">
 <h2 className="text-xl font-semibold mb-2">Typography</h2>
 <p className="text-gray-600">
 Utilities like text-xs, text-sm, and text-lg control font size and
 improve readability.
 </p>
 </div>

 {/* Card 2 */}
 <div className="bg-white p-6 rounded-lg shadow border">
 <h2 className="text-xl font-semibold mb-2">Spacing</h2>
 <p className="text-gray-600">
 Padding and margin utilities such as p-4, m-2, and px-6 help
 control layout spacing.
 </p>
 </div>

 {/* Card 3 */}
 <div className="bg-white p-6 rounded-lg shadow border">
 <h2 className="text-xl font-semibold mb-2">Colors</h2>
 <p className="text-gray-600">
 Classes like bg-blue-500, text-white, and border-gray-300 add color
 to backgrounds, text, and borders.
 </p>
 </div>

 {/* Card 4 */}
 <div className="bg-white p-6 rounded-lg shadow border">
 <h2 className="text-xl font-semibold mb-2">Flexbox</h2>
 <p className="text-gray-600">
 Flex utilities like flex, justify-center, and items-center help
 align and position elements easily.
 </p>
 </div>

 {/* Card 5 */}
 <div className="bg-white p-6 rounded-lg shadow border">
 <h2 className="text-xl font-semibold mb-2">Responsive Design</h2>
 <p className="text-gray-600">
 Breakpoints like sm:, md:, and lg: allow layouts to adjust for
 mobile, tablet, and desktop screens.
 </p>
 </div>

 </div>
 </div>
 );
}

export default App;
