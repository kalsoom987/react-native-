import React, { useState } from "react";
import { StyleSheet, View, Text, TouchableOpacity, FlatList } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import GoalModal from "./components/GoalModal";
import DeleteModal from "./components/DeleteModal";

export default function App() {
  const [task, setTask] = useState("");
  const [goals, setGoals] = useState([]);

  const [goalModalVisible, setGoalModalVisible] = useState(false);
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [goalMode, setGoalMode] = useState("add"); 
  const [editingGoalId, setEditingGoalId] = useState(null);
  const [goalToDelete, setGoalToDelete] = useState(null);

  
  const openAddModal = () => {
    setTask("");
    setGoalMode("add");
    setGoalModalVisible(true);
  };

  
  const openUpdateModal = (goal) => {
    setTask(goal.text);
    setEditingGoalId(goal.id);
    setGoalMode("update");
    setGoalModalVisible(true);
  };

  const addOrUpdateGoal = () => {
    if (task.trim().length === 0) return;

    if (goalMode === "add") {
      setGoals((currentGoals) => [
        ...currentGoals,
        { id: Date.now().toString(), text: task },
      ]);
    } else {
      setGoals((currentGoals) =>
        currentGoals.map((goal) =>
          goal.id === editingGoalId ? { ...goal, text: task } : goal
        )
      );
    }

    setTask("");
    setGoalModalVisible(false);
    setEditingGoalId(null);
  };

  const confirmDelete = (id) => {
    setGoalToDelete(id);
    setDeleteModalVisible(true);
  };

  const deleteGoal = () => {
    setGoals((currentGoals) => currentGoals.filter((goal) => goal.id !== goalToDelete));
    setDeleteModalVisible(false);
    setGoalToDelete(null);
  };

  return (
    <View style={styles.appContainer}>
     

      <TouchableOpacity onPress={openAddModal}>
        <Ionicons name="add-circle" size={50} color="#007BFF" />
      </TouchableOpacity>

      <View style={styles.listContainer}>
        <Text style={styles.heading}>List of Goals</Text>
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.goalRow}>
              <Text style={styles.goalItem}>• {item.text}</Text>
              <View style={{ flexDirection: "row" }}>
                <TouchableOpacity
                  onPress={() => openUpdateModal(item)}
                  style={{ marginRight: 10 }}
                >
                  <Ionicons name="create" size={24} color="blue" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => confirmDelete(item.id)}>
                  <Ionicons name="trash" size={24} color="red" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      </View>

      
      <GoalModal
        visible={goalModalVisible}
        task={task}
        setTask={setTask}
        onSubmit={addOrUpdateGoal}
        onClose={() => setGoalModalVisible(false)}
        mode={goalMode}
      />

      <DeleteModal
        visible={deleteModalVisible}
        onDelete={deleteGoal}
        onClose={() => setDeleteModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
    backgroundColor: "#F8F9FA",
  },
  listContainer: {
    marginTop: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  goalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#E9ECEF",
    padding: 10,
    borderRadius: 5,
    marginBottom: 8,
  },
  goalItem: {
    fontSize: 16,
    color: "#000",
  },
});
