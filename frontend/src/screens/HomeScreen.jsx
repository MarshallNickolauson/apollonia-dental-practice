import { useGetEmployeesQuery } from '../slices/employeeApiSlice';
import { useGetDepartmentsQuery } from '../slices/departmentApiSlice';
import Card from '../components/Card';
import Loader from '../components/Loader';
import Badge from '../components/Badge';
import { FaUsers, FaBuilding, FaUserTie, FaChartLine } from 'react-icons/fa';

const HomeScreen = () => {
    const { data: employees, isLoading: employeesLoading } = useGetEmployeesQuery();
    const { data: departments, isLoading: departmentsLoading } = useGetDepartmentsQuery();

    if (employeesLoading || departmentsLoading) {
        return <Loader text="Loading dashboard..." />;
    }

    const totalEmployees = employees?.length || 0;
    const totalDepartments = departments?.length || 0;

    // Calculate department distribution
    const departmentStats = departments?.map(dept => {
        const deptEmployees = employees?.filter(emp => emp.department_id === dept.id) || [];
        return {
            ...dept,
            employeeCount: deptEmployees.length,
        };
    }) || [];

    // Find largest department
    const largestDepartment = departmentStats.reduce((max, dept) =>
        dept.employeeCount > (max?.employeeCount || 0) ? dept : max, null
    );

    return (
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-gray-800 mb-2 font-ropa">
                    Employee Management Dashboard
                </h1>
                <p className="text-gray-600">
                    Overview of your dental practice workforce
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {/* Total Employees */}
                <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white" hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium mb-1">Total Employees</p>
                            <p className="text-4xl font-bold">{totalEmployees}</p>
                        </div>
                        <div className="bg-white/20 p-4 rounded-full">
                            <FaUsers className="text-3xl" />
                        </div>
                    </div>
                </Card>

                {/* Total Departments */}
                <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white" hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm font-medium mb-1">Departments</p>
                            <p className="text-4xl font-bold">{totalDepartments}</p>
                        </div>
                        <div className="bg-white/20 p-4 rounded-full">
                            <FaBuilding className="text-3xl" />
                        </div>
                    </div>
                </Card>

                {/* Average per Department */}
                <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white" hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-100 text-sm font-medium mb-1">Avg per Dept</p>
                            <p className="text-4xl font-bold">
                                {totalDepartments > 0 ? (totalEmployees / totalDepartments).toFixed(1) : 0}
                            </p>
                        </div>
                        <div className="bg-white/20 p-4 rounded-full">
                            <FaChartLine className="text-3xl" />
                        </div>
                    </div>
                </Card>

                {/* Largest Department */}
                <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white" hover>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-orange-100 text-sm font-medium mb-1">Largest Dept</p>
                            <p className="text-2xl font-bold truncate">
                                {largestDepartment?.name || 'N/A'}
                            </p>
                            <p className="text-orange-100 text-sm">
                                {largestDepartment?.employeeCount || 0} employees
                            </p>
                        </div>
                        <div className="bg-white/20 p-4 rounded-full">
                            <FaUserTie className="text-3xl" />
                        </div>
                    </div>
                </Card>
            </div>

            {/* Department Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Department List */}
                <Card>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                        <FaBuilding className="mr-3 text-dental-blue" />
                        Department Overview
                    </h2>
                    <div className="space-y-3">
                        {departmentStats.length > 0 ? (
                            departmentStats
                                .sort((a, b) => b.employeeCount - a.employeeCount)
                                .map(dept => (
                                    <div
                                        key={dept.id}
                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                                    >
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-gray-800">{dept.name}</h3>
                                            <p className="text-sm text-gray-600">
                                                {dept.description || 'No description'}
                                            </p>
                                        </div>
                                        <Badge variant="primary" size="lg">
                                            {dept.employeeCount} {dept.employeeCount === 1 ? 'employee' : 'employees'}
                                        </Badge>
                                    </div>
                                ))
                        ) : (
                            <p className="text-gray-500 text-center py-8">No departments found</p>
                        )}
                    </div>
                </Card>

                {/* Recent Activity / Quick Actions */}
                <Card>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center">
                        <FaUsers className="mr-3 text-dental-teal" />
                        Quick Stats
                    </h2>
                    <div className="space-y-4">
                        {/* Department Distribution */}
                        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 rounded-lg">
                            <h3 className="font-semibold text-gray-700 mb-2">Department Distribution</h3>
                            <div className="space-y-2">
                                {departmentStats.length > 0 ? (
                                    departmentStats.map(dept => {
                                        const percentage = totalEmployees > 0
                                            ? (dept.employeeCount / totalEmployees * 100).toFixed(1)
                                            : 0;
                                        return (
                                            <div key={dept.id}>
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span className="text-gray-700">{dept.name}</span>
                                                    <span className="text-gray-600 font-medium">{percentage}%</span>
                                                </div>
                                                <div className="w-full bg-gray-200 rounded-full h-2">
                                                    <div
                                                        className="bg-dental-blue h-2 rounded-full transition-all duration-500"
                                                        style={{ width: `${percentage}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <p className="text-gray-500 text-sm">No data available</p>
                                )}
                            </div>
                        </div>

                        {/* Summary Info */}
                        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg">
                            <h3 className="font-semibold text-gray-700 mb-3">System Summary</h3>
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Total Workforce:</span>
                                    <span className="font-semibold text-gray-800">{totalEmployees} people</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Active Departments:</span>
                                    <span className="font-semibold text-gray-800">{totalDepartments}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600">Smallest Department:</span>
                                    <span className="font-semibold text-gray-800">
                                        {departmentStats.length > 0
                                            ? departmentStats.reduce((min, dept) =>
                                                dept.employeeCount < min.employeeCount ? dept : min
                                            ).name
                                            : 'N/A'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </section>
    );
};

export default HomeScreen;
