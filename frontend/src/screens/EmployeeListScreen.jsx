import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
    useDeleteEmployeeMutation,
    useGetEmployeesQuery,
    useCreateEmployeeMutation,
} from '../slices/employeeApiSlice';
import { FaEdit, FaTrashAlt, FaPlus, FaUsers } from 'react-icons/fa';
import { useGetDepartmentsQuery } from '../slices/departmentApiSlice';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import Select from '../components/Select';
import Loader from '../components/Loader';
import Card from '../components/Card';
import Badge from '../components/Badge';
import ConfirmModal from '../components/ConfirmModal';

const EmployeeListScreen = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const [deletingEmployeeId, setDeletingEmployeeId] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [employeeToDelete, setEmployeeToDelete] = useState(null);
    const [newEmployee, setNewEmployee] = useState({
        firstName: '',
        lastName: '',
        department: '',
    });

    const {
        data: employees,
        isLoading: isEmployeesLoading,
        error,
        refetch,
    } = useGetEmployeesQuery();

    useEffect(() => {
        refetch();
    }, [location])

    const { data: departments } = useGetDepartmentsQuery();

    const [deleteEmployee] = useDeleteEmployeeMutation();
    const [createEmployee, { isLoading: isCreating }] =
        useCreateEmployeeMutation();

    const handleDeleteClick = (employee) => {
        setEmployeeToDelete(employee);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!employeeToDelete) return;

        setDeletingEmployeeId(employeeToDelete._id);
        setShowDeleteModal(false);

        try {
            await deleteEmployee(employeeToDelete._id).unwrap();
            refetch();
        } catch (error) {
            console.error('Error deleting employee:', error);
        } finally {
            setDeletingEmployeeId(null);
            setEmployeeToDelete(null);
        }
    };

    const isFormValid = Object.values(newEmployee).every(
        (value) => value && value.trim() !== ''
    );

    const handleAddEmployee = async () => {
        try {
            await createEmployee(newEmployee).unwrap();
            refetch();
            setShowModal(false);
            setNewEmployee({
                firstName: '',
                lastName: '',
                department: '',
            });
        } catch (error) {
            console.error('Error creating employee:', error);
        }
    };

    if (isEmployeesLoading) return <Loader text="Loading employees..." />;

    if (error) {
        return (
            <Card className="bg-red-50 border-red-200">
                <h1 className="text-2xl font-bold text-red-700 mb-2">Error</h1>
                <p className="text-red-600">Status: {error.status}</p>
                <p className="text-red-600">
                    Message: {error.error?.data?.message || error.error || 'Something went wrong'}
                </p>
            </Card>
        );
    }

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <div>
                    <h1 className="text-4xl font-bold text-gray-800 mb-2 font-ropa">
                        Employee Database
                    </h1>
                    <p className="text-gray-600">
                        Manage your dental practice team members
                    </p>
                </div>
                <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setShowModal(true)}
                    className="mt-4 sm:mt-0 flex items-center space-x-2"
                >
                    <FaPlus />
                    <span>Add Employee</span>
                </Button>
            </div>

            {/* Employee Table Card */}
            <Card>
                {/* Table Header */}
                <div className="bg-gradient-to-r from-dental-blue to-dental-teal text-white p-4 rounded-t-lg -m-6 mb-4">
                    <div className="grid grid-cols-4 gap-4 font-semibold">
                        <div className="text-center">First Name</div>
                        <div className="text-center">Last Name</div>
                        <div className="text-center">Department</div>
                        <div className="text-center">Actions</div>
                    </div>
                </div>

                {/* Employee Rows */}
                <div className="space-y-2">
                    {employees && employees.length > 0 ? (
                        employees.map((employee) => (
                            <div
                                key={employee._id}
                                className="grid grid-cols-4 gap-4 items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                            >
                                <div className="text-center font-medium text-gray-800">
                                    {employee.firstName}
                                </div>
                                <div className="text-center font-medium text-gray-800">
                                    {employee.lastName}
                                </div>
                                <div className="text-center">
                                    <Badge variant="primary">
                                        {employee.department?.name || 'N/A'}
                                    </Badge>
                                </div>
                                <div className="flex justify-center space-x-3">
                                    {deletingEmployeeId === employee._id ? (
                                        <Loader size={25} text="" />
                                    ) : (
                                        <>
                                            <button
                                                onClick={() => navigate(`/employee/${employee._id}`)}
                                                className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-100 rounded"
                                                title="Edit employee"
                                            >
                                                <FaEdit size={18} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteClick(employee)}
                                                className="text-red-600 hover:text-red-800 transition-colors p-2 hover:bg-red-100 rounded"
                                                title="Delete employee"
                                            >
                                                <FaTrashAlt size={18} />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12 text-gray-500">
                            <FaUsers className="mx-auto text-6xl mb-4 text-gray-300" />
                            <p className="text-lg">No employees found</p>
                            <p className="text-sm">Click "Add Employee" to get started</p>
                        </div>
                    )}
                </div>
            </Card>

            {/* Add Employee Modal */}
            <Modal
                isOpen={showModal}
                onClose={() => setShowModal(false)}
                title="Add New Employee"
                maxWidth="max-w-lg"
            >
                <form onSubmit={(e) => e.preventDefault()}>
                    <Input
                        label="First Name"
                        value={newEmployee.firstName}
                        onChange={(e) =>
                            setNewEmployee({
                                ...newEmployee,
                                firstName: e.target.value,
                            })
                        }
                        placeholder="Enter first name"
                        required
                    />
                    <Input
                        label="Last Name"
                        value={newEmployee.lastName}
                        onChange={(e) =>
                            setNewEmployee({
                                ...newEmployee,
                                lastName: e.target.value,
                            })
                        }
                        placeholder="Enter last name"
                        required
                    />
                    <Select
                        label="Department"
                        value={newEmployee.department}
                        onChange={(e) =>
                            setNewEmployee({
                                ...newEmployee,
                                department: e.target.value,
                            })
                        }
                        options={departments?.map((dept) => ({
                            value: dept._id,
                            label: dept.name,
                        })) || []}
                        placeholder="Select a department"
                        required
                    />
                    <div className="flex justify-end space-x-3 mt-6">
                        <Button
                            variant="secondary"
                            onClick={() => setShowModal(false)}
                            disabled={isCreating}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleAddEmployee}
                            disabled={isCreating || !isFormValid}
                        >
                            {isCreating ? 'Adding...' : 'Add Employee'}
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setEmployeeToDelete(null);
                }}
                onConfirm={handleDelete}
                title="Delete Employee"
                message={`Are you sure you want to delete ${employeeToDelete?.firstName} ${employeeToDelete?.lastName}? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
            />
        </div>
    );
};

export default EmployeeListScreen;
