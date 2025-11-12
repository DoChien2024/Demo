import { useState, useCallback } from "react";

/**
 * Custom hook for managing modal state and CRUD operations
 * @param {Function} handleCreate - Function to create new item
 * @param {Function} handleUpdate - Function to update existing item
 */
export default function useListModal(handleCreate, handleUpdate) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const openCreateModal = useCallback(() => {
    setSelectedItem(null);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((item) => {
    setSelectedItem(item);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setSelectedItem(null);
  }, []);

  const handleSave = useCallback((values) => {
    if (selectedItem?.id || selectedItem?.tempId) {
      handleUpdate(selectedItem.id || selectedItem.tempId, values);
    } else {
      handleCreate(values);
    }
  }, [selectedItem, handleCreate, handleUpdate]);

  return {
    modalOpen,
    selectedItem,
    openCreateModal,
    openEditModal,
    closeModal,
    handleSave,
  };
}
