import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {
  FlatList,
  LayoutAnimation,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import * as Progress from 'react-native-progress';
import {styles} from './styles';
import {useAppDispatch, useAppSelector} from '../../redux/hooks';
import {
  addTodo,
  removeTodo,
  toggleTodo,
  undoRemove,
  updateTodoTitle,
} from '../../redux/slices/todoSlice';

type TodoRowProps = {
  id: string;
  title: string;
  completed: boolean;
  isEditing: boolean;
  editValue: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onStartEdit: (id: string, title: string) => void;
  onChangeEditValue: (value: string) => void;
  onSaveEdit: (id: string) => void;
  onCancelEdit: () => void;
};

const TodoRow = memo((props: TodoRowProps) => {
  const {
    id,
    title,
    completed,
    isEditing,
    editValue,
    onToggle,
    onDelete,
    onStartEdit,
    onChangeEditValue,
    onSaveEdit,
    onCancelEdit,
  } = props;

  return (
    <View style={styles.row}>
      <TouchableOpacity
        onPress={() => onToggle(id)}
        style={styles.checkbox}
        accessibilityRole="checkbox"
        accessibilityState={{checked: completed}}>
        {completed ? <View style={styles.checkboxInner} /> : null}
      </TouchableOpacity>

      {isEditing ? (
        <TextInput
          value={editValue}
          onChangeText={onChangeEditValue}
          style={styles.input}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={() => onSaveEdit(id)}
        />
      ) : (
        <Text
          style={[
            styles.title,
            completed ? styles.titleCompleted : undefined,
          ]}>
          {title}
        </Text>
      )}

      {isEditing ? (
        <>
          <TouchableOpacity style={styles.btn} onPress={() => onSaveEdit(id)}>
            <Text style={styles.btnText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={onCancelEdit}>
            <Text style={styles.btnText}>Cancel</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => onStartEdit(id, title)}>
            <Text style={styles.btnText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btn} onPress={() => onDelete(id)}>
            <Text style={styles.btnText}>Delete</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
});

const Todo = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.todo.items);
  const lastDeleted = useAppSelector(state => state.todo.lastDeleted);

  const [newTitle, setNewTitle] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const completedCount = useMemo(
    () => items.filter(t => t.completed).length,
    [items],
  );

  const progress = useMemo(() => {
    if (items.length === 0) return 0;
    return completedCount / items.length;
  }, [completedCount, items.length]);

  const onAdd = useCallback(() => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    dispatch(addTodo(trimmed));
    setNewTitle('');
  }, [dispatch, newTitle]);

  const onToggle = useCallback(
    (id: string) => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      dispatch(toggleTodo(id));
    },
    [dispatch],
  );

  const onDelete = useCallback(
    (id: string) => {
      LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
      dispatch(removeTodo(id));
      if (editingId === id) {
        setEditingId(null);
        setEditValue('');
      }
    },
    [dispatch, editingId],
  );

  const onStartEdit = useCallback((id: string, title: string) => {
    setEditingId(id);
    setEditValue(title);
  }, []);

  const onCancelEdit = useCallback(() => {
    setEditingId(null);
    setEditValue('');
  }, []);

  const onSaveEdit = useCallback(
    (id: string) => {
      const trimmed = editValue.trim();
      if (!trimmed) return;
      dispatch(updateTodoTitle({id, title: trimmed}));
      setEditingId(null);
      setEditValue('');
    },
    [dispatch, editValue],
  );

  const onUndo = useCallback(() => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    dispatch(undoRemove());
  }, [dispatch]);

  const renderItem = useCallback(
    ({item}: {item: (typeof items)[number]}) => (
      <TodoRow
        id={item.id}
        title={item.title}
        completed={item.completed}
        isEditing={editingId === item.id}
        editValue={editingId === item.id ? editValue : ''}
        onToggle={onToggle}
        onDelete={onDelete}
        onStartEdit={onStartEdit}
        onChangeEditValue={setEditValue}
        onSaveEdit={onSaveEdit}
        onCancelEdit={onCancelEdit}
      />
    ),
    [
      editValue,
      editingId,
      onCancelEdit,
      onDelete,
      onSaveEdit,
      onStartEdit,
      onToggle,
    ],
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionText}>
          Completed: {completedCount}/{items.length}
        </Text>
        <Progress.Bar progress={progress} width={null} />

        <View style={styles.inputRow}>
          <TextInput
            value={newTitle}
            onChangeText={setNewTitle}
            placeholder="New todo..."
            style={styles.input}
            returnKeyType="done"
            onSubmitEditing={onAdd}
          />
          <TouchableOpacity style={styles.btn} onPress={onAdd}>
            <Text style={styles.btnText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        keyboardShouldPersistTaps="handled"
      />

      {lastDeleted ? (
        <View style={styles.undoBar}>
          <Text style={styles.undoText} numberOfLines={1}>
            Deleted "{lastDeleted.item.title}"
          </Text>
          <TouchableOpacity style={styles.btn} onPress={onUndo}>
            <Text style={styles.btnText}>Undo</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
};

export default Todo;
