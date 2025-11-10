import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    useDeleteEmployeeMutation,
    useGetEmployeeByIdQuery,
    useUpdateEmployeeMutation,
} from '../slices/employeeApiSlice';
import { FaTrashAlt, FaArrowLeft, FaUserEdit, FaSave } from 'react-icons/fa';
import { useGetDepartmentsQuery } from '../slices/departmentApiSlice';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Loader from '../components/Loader';
import Card from '../components/Card';
import Badge from '../components/Badge';
import ConfirmModal from '../components/ConfirmModal';

const EmployeeScreen = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [updateEmployee, { isLoading: isEmployeeUpdating }] =
        useUpdateEmployeeMutation();
    const [deleteEmployee, { isLoading: isEmployeeDeleting }] =
        useDeleteEmployeeMutation();
    const { data: employee, error, isLoading } = useGetEmployeeByIdQuery(id);
    const { data: departments } = useGetDepartmentsQuery();

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        departmentId: '',
    });

    useEffect(() => {
        if (employee) {
            setFormData({
                firstName: employee.firstName,
                lastName: employee.lastName,
                departmentId: employee.department,
            });
        }
    }, [employee]);

    const handleDeleteClick = () => {
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        setShowDeleteModal(false);
        try {
            await deleteEmployee(id).unwrap();
            navigate('/employees');
        } catch (error) {
            console.error('Error deleting employee:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await updateEmployee({
                id: id,
                data: {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    department: formData.departmentId,
                },
            }).unwrap();
            console.log(res);
        } catch (error) {
            console.error('Error updating employee:', error);
        }
    };

    if (isLoading) return <Loader text="Loading employee details..." />;

    if (error) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <Card className="bg-red-50 border-red-200">
                    <h1 className="text-2xl font-bold text-red-700 mb-2">Error</h1>
                    <p className="text-red-600">Status: {error.status}</p>
                    <p className="text-red-600">
                        Message: {error.error?.data?.message || error.error || 'Something went wrong'}
                    </p>
                    <div className="mt-4">
                        <Button variant="secondary" onClick={() => navigate('/employees')}>
                            <FaArrowLeft className="mr-2" /> Back to Employees
                        </Button>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2 font-ropa flex items-center">
                        <FaUserEdit className="mr-3 text-dental-blue" />
                        Edit Employee
                    </h1>
                    <p className="text-gray-600">
                        Update employee information
                    </p>
                </div>
                <div className="flex space-x-3 mt-4 sm:mt-0">
                    <Button
                        variant="secondary"
                        onClick={() => navigate('/employees')}
                    >
                        <FaArrowLeft className="mr-2" /> Back
                    </Button>
                    <Button
                        variant="danger"
                        onClick={handleDeleteClick}
                        disabled={isEmployeeDeleting}
                    >
                        <FaTrashAlt className="mr-2" />
                        {isEmployeeDeleting ? 'Deleting...' : 'Delete'}
                    </Button>
                </div>
            </div>

            {/* Employee Info Card */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <Card className="lg:col-span-2">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6">
                        Employee Information
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <Input
                            label="First Name"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Enter first name"
                            required
                        />
                        <Input
                            label="Last Name"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Enter last name"
                            required
                        />
                        <Select
                            label="Department"
                            value={formData.departmentId}
                            onChange={(e) =>
                                setFormData((prevData) => ({
                                    ...prevData,
                                    departmentId: e.target.value,
                                }))
                            }
                            options={departments?.map((dept) => ({
                                value: dept._id,
                                label: dept.name,
                            })) || []}
                            placeholder="Select a department"
                            required
                        />

                        <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                            <Button
                                variant="secondary"
                                type="button"
                                onClick={() => navigate('/employees')}
                                disabled={isEmployeeUpdating}
                            >
                                Cancel
                            </Button>
                            <Button
                                variant="primary"
                                type="submit"
                                disabled={isEmployeeUpdating}
                            >
                                <FaSave className="mr-2" />
                                {isEmployeeUpdating ? 'Saving...' : 'Save Changes'}
                            </Button>
                        </div>
                    </form>
                </Card>

                {/* Summary Card */}
                <Card className="bg-gradient-to-br from-blue-50 to-cyan-50">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Summary</h2>
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Employee Name</p>
                            <p className="text-lg font-semibold text-gray-800">
                                {employee?.firstName} {employee?.lastName}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 mb-1">Current Department</p>
                            <Badge variant="primary" size="md">
                                {employee?.department?.name || 'Not assigned'}
                            </Badge>
                        </div>
                        <div className="pt-4 border-t border-gray-200">
                            <p className="text-xs text-gray-500 italic">
                                Make changes to the form and click "Save Changes" to update this employee's information.
                            </p>
                        </div>
                    </div>
                </Card>
            </div>

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => setShowDeleteModal(false)}
                onConfirm={handleDelete}
                title="Delete Employee"
                message={`Are you sure you want to delete ${employee?.firstName} ${employee?.lastName}? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
            />
        </div>
    );
};

export default EmployeeScreen;
