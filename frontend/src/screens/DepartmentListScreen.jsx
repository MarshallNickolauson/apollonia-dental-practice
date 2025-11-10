import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    useDeleteDepartmentMutation,
    useGetDepartmentsQuery,
    useCreateDepartmentMutation,
    useUpdateDepartmentMutation,
} from '../slices/departmentApiSlice';
import { FaEdit, FaTrashAlt, FaPlus, FaBuilding } from 'react-icons/fa';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Input from '../components/Input';
import Loader from '../components/Loader';
import Card from '../components/Card';
import Badge from '../components/Badge';
import ConfirmModal from '../components/ConfirmModal';

const DepartmentListScreen = () => {
    const navigate = useNavigate();
    const [deletingDepartmentId, setDeletingDepartmentId] = useState(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [departmentToDelete, setDepartmentToDelete] = useState(null);
    const [newDepartmentName, setNewDepartmentName] = useState('');
    const [editingDepartmentId, setEditingDepartmentId] = useState(null);

    const {
        data: departments,
        isLoading: isDepartmentsLoading,
        error,
        refetch,
    } = useGetDepartmentsQuery();

    const [deleteDepartment] = useDeleteDepartmentMutation();
    const [createDepartment, { isLoading: isCreating }] =
        useCreateDepartmentMutation();
    const [updateDepartment, { isLoading: isUpdating }] =
        useUpdateDepartmentMutation();

    const handleAddDepartment = async () => {
        if (newDepartmentName.trim() === '') return;

        try {
            await createDepartment({ name: newDepartmentName }).unwrap();
            refetch();
            setShowAddModal(false);
            setNewDepartmentName('');
        } catch (error) {
            console.error('Error creating department:', error);
        }
    };

    const handleEditDepartment = async () => {
        if (newDepartmentName.trim() === '') return;

        try {
            await updateDepartment({
                id: editingDepartmentId,
                data: { name: newDepartmentName },
            }).unwrap();
            refetch();
            setShowEditModal(false);
            setNewDepartmentName('');
        } catch (error) {
            console.error('Error updating department:', error);
        }
    };

    const handleDeleteClick = (department) => {
        setDepartmentToDelete(department);
        setShowDeleteModal(true);
    };

    const handleDelete = async () => {
        if (!departmentToDelete) return;

        setDeletingDepartmentId(departmentToDelete._id);
        setShowDeleteModal(false);

        try {
            await deleteDepartment(departmentToDelete._id).unwrap();
            refetch();
        } catch (error) {
            console.error('Error deleting department:', error);
        } finally {
            setDeletingDepartmentId(null);
            setDepartmentToDelete(null);
        }
    };

    const isFormValid = newDepartmentName.trim() !== '';

    if (isDepartmentsLoading) return <Loader text="Loading departments..." />;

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
                        Department Database
                    </h1>
                    <p className="text-gray-600">
                        Manage organizational departments
                    </p>
                </div>
                <Button
                    variant="primary"
                    size="lg"
                    onClick={() => setShowAddModal(true)}
                    className="mt-4 sm:mt-0 flex items-center space-x-2"
                >
                    <FaPlus />
                    <span>Add Department</span>
                </Button>
            </div>

            {/* Departments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments && departments.length > 0 ? (
                    departments.map((department) => (
                        <Card
                            key={department._id}
                            className="relative"
                            hover
                        >
                            {/* Department Icon */}
                            <div className="flex items-start justify-between mb-4">
                                <div className="flex items-center space-x-3">
                                    <div className="bg-gradient-to-br from-dental-blue to-dental-teal p-3 rounded-lg">
                                        <FaBuilding className="text-white text-2xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">
                                            {department.name}
                                        </h3>
                                        <Badge variant="info" size="sm">
                                            Department
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            {/* Description if exists */}
                            {department.description && (
                                <p className="text-gray-600 text-sm mb-4">
                                    {department.description}
                                </p>
                            )}

                            {/* Actions */}
                            <div className="flex justify-end space-x-2 pt-4 border-t border-gray-200">
                                {deletingDepartmentId === department._id ? (
                                    <Loader size={25} text="" />
                                ) : (
                                    <>
                                        <button
                                            onClick={() => {
                                                setEditingDepartmentId(department._id);
                                                setNewDepartmentName(department.name);
                                                setShowEditModal(true);
                                            }}
                                            className="text-blue-600 hover:text-blue-800 transition-colors p-2 hover:bg-blue-100 rounded"
                                            title="Edit department"
                                        >
                                            <FaEdit size={18} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteClick(department)}
                                            className="text-red-600 hover:text-red-800 transition-colors p-2 hover:bg-red-100 rounded"
                                            title="Delete department"
                                        >
                                            <FaTrashAlt size={18} />
                                        </button>
                                    </>
                                )}
                            </div>
                        </Card>
                    ))
                ) : (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        <FaBuilding className="mx-auto text-6xl mb-4 text-gray-300" />
                        <p className="text-lg">No departments found</p>
                        <p className="text-sm">Click "Add Department" to get started</p>
                    </div>
                )}
            </div>

            {/* Add Department Modal */}
            <Modal
                isOpen={showAddModal}
                onClose={() => {
                    setShowAddModal(false);
                    setNewDepartmentName('');
                }}
                title="Add New Department"
                maxWidth="max-w-lg"
            >
                <form onSubmit={(e) => e.preventDefault()}>
                    <Input
                        label="Department Name"
                        value={newDepartmentName}
                        onChange={(e) => setNewDepartmentName(e.target.value)}
                        placeholder="Enter department name"
                        required
                    />
                    <div className="flex justify-end space-x-3 mt-6">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setShowAddModal(false);
                                setNewDepartmentName('');
                            }}
                            disabled={isCreating}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleAddDepartment}
                            disabled={isCreating || !isFormValid}
                        >
                            {isCreating ? 'Adding...' : 'Add Department'}
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Edit Department Modal */}
            <Modal
                isOpen={showEditModal}
                onClose={() => {
                    setShowEditModal(false);
                    setNewDepartmentName('');
                }}
                title="Edit Department"
                maxWidth="max-w-lg"
            >
                <form onSubmit={(e) => e.preventDefault()}>
                    <Input
                        label="Department Name"
                        value={newDepartmentName}
                        onChange={(e) => setNewDepartmentName(e.target.value)}
                        placeholder="Enter department name"
                        required
                    />
                    <div className="flex justify-end space-x-3 mt-6">
                        <Button
                            variant="secondary"
                            onClick={() => {
                                setShowEditModal(false);
                                setNewDepartmentName('');
                            }}
                            disabled={isUpdating}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="primary"
                            onClick={handleEditDepartment}
                            disabled={isUpdating || !isFormValid}
                        >
                            {isUpdating ? 'Updating...' : 'Update Department'}
                        </Button>
                    </div>
                </form>
            </Modal>

            {/* Delete Confirmation Modal */}
            <ConfirmModal
                isOpen={showDeleteModal}
                onClose={() => {
                    setShowDeleteModal(false);
                    setDepartmentToDelete(null);
                }}
                onConfirm={handleDelete}
                title="Delete Department"
                message={`Are you sure you want to delete the "${departmentToDelete?.name}" department? This action cannot be undone.`}
                confirmText="Delete"
                cancelText="Cancel"
            />
        </div>
    );
};

export default DepartmentListScreen;
