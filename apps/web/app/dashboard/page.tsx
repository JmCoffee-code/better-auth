export default function Dashboard() {
    return (
        <div className="container mx-auto px-4 py-9">
            <div className="max-w-4xl mx-auto">
                <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Protected Content</h2>
                    <p>
                        This is a protected dashboard page that only authenticated users can access.
                    </p>
                </div>
            </div>

        </div>
    )
}