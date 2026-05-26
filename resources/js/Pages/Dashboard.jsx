import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, usedFeatures }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-100">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12 bg-gray-100 dark:bg-gray-900 min-h-screen">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    
                    <div className="overflow-hidden bg-white dark:bg-gray-800 shadow-sm sm:rounded-lg">
                        
                        <div className="relative overflow-x-auto">
                            <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
                                
                                <thead className="text-sm border-b border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200">
                                    <tr>
                                        <th className="px-6 py-3 bg-gray-50 dark:bg-gray-700 font-medium">
                                            Feature
                                        </th>
                                        <th className="px-6 py-3 font-medium">
                                            Credits
                                        </th>
                                        <th className="px-6 py-3 bg-gray-50 dark:bg-gray-700 font-medium">
                                            Date
                                        </th>
                                        <th className="px-6 py-3 font-medium">
                                            Additional Data
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {usedFeatures.data.map((usedFeature) =>
                                    (
                                        <tr
                                        key={usedFeature.id}
                                        className="bg-white border-b dark:bg-gray-800 dark:border-gray-700"
                                        >
                                            <th
                                            scope="row"
                                            className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white"
                                            >
                                           {usedFeature.feature.name}
                                            </th>
                                            <td
                                            className="px-6 py-4"
                                            >
                                                {usedFeature.credits}
                                            </td>
                                             <td
                                            className="px-6 py-4"
                                            >
                                                {usedFeature.created_at}
                                            </td>
                                             <td
                                            className="px-6 py-4"
                                            >
                                                 <div className="space-y-1">
        <div>
            <span className="font-semibold">Result:</span>{" "}
            {usedFeature.data?.result}
        </div>

        <div className="text-gray-500 text-sm">
            <div>number1: {usedFeature.data?.input?.number1}</div>
            <div>number2: {usedFeature.data?.input?.number2}</div>
        </div>
    </div>
                                            </td>
                                        </tr>

                                    )
                                )}

                                {
                                    !usedFeatures.data.length && (
                                        <tr>
                                            <td
                                            colSpan="4"
                                            className="text-center p-8" 
                                            >
                                            You have not used any features yet.
                                            </td>

                                        </tr>
                                    )
                                }
                                </tbody>

                            </table>
                        </div>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
