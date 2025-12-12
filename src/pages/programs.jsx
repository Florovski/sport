import { useCallback, useState } from "react";
import {
  usePrograms,
  useCreateProgram,
  useUpdateProgram,
  useDeleteProgram,
} from "../components/hooks/usePrograms";
import ProgramCard from "../components/card/ProgramCard";
import { useAuth } from "../components/context/AuthContext";
import "../styles/programs/Programs.css";
import { useForm } from "react-hook-form";
import TextInput from "../components/inputs/TextInput";

const Programs = () => {
  const { isAdmin, logout } = useAuth();
  const { data = [], isLoading, isError, error } = usePrograms();

  const createMutation = useCreateProgram();
  const updateMutation = useUpdateProgram();
  const deleteMutation = useDeleteProgram();

  const [isAdding, setIsAdding] = useState(false);

  const {
    watch,
    setValue,
    register,
    formState: { error: newArror },
    handleSubmit,
  } = useForm({
    defaultValues: {
      name: "",
      price: "",
      id: null,
      description: "",
      image: "",
    },
  });

  const handleAdd = useCallback(() => {
    (values) => {
      createMutation.mutate(
        { ...values },
        { onSuccess: () => setIsAdding(false) }
      );
    };
  }, []);

  const startEdit = (program) => {
    setIsAdding(true);
    Object.entries(program).forEach((el) => {
      setValue(el[0], el[1]);
    });
  };

  const handleEdit = (values) => {
    updateMutation.mutate({ ...values }, { onSuccess: () => setEditId(null) });
  };

  const onSubmit = (values) => {
    if (values.id) {
      return handleEdit(values);
    }

    return handleAdd(values);
  };

  const handleDelete = (id) => {
    if (window.confirm("Удалить программу?")) deleteMutation.mutate(id);
  };

  return (
    <div>
      <main className="programs-main">
        <h1 className="programs-title">Программы клуба</h1>
        {isAdmin && (
          <div className="admin-panel">
            <button className="add-btn" onClick={() => setIsAdding(true)}>
              Добавить программу
            </button>
            <button className="logout-btn" onClick={logout}>
              Выйти
            </button>
          </div>
        )}

        {isAdding && (
          <form onSubmit={handleSubmit(onSubmit)}>
            <TextInput
              register={register}
              name={"name"}
              type={"text"}
              label={"Название"}
              errors={newArror}
            />
            <TextInput
              register={register}
              name={"price"}
              type={"number"}
              label={"Цена"}
              errors={newArror}
            />
            <TextInput
              register={register}
              name={"image"}
              type={"text"}
              label={"Изображение"}
              errors={newArror}
            />
            <TextInput
              register={register}
              name={"description"}
              type={"text"}
              label={"Описание"}
              errors={newArror}
            />

            <button onClick={handleSubmit(onSubmit)}>Создать</button>
          </form>
        )}

        {isError ? (
          <div className="error-msg">{error.message}</div>
        ) : isLoading ? (
          <div className="loading-msg">Загрузка...</div>
        ) : (
          <div className="programs-grid">
            {data.map((program) => (
              <div key={program.id} className="program-card-wrap">
                <ProgramCard {...program} />
                {isAdmin && (
                  <div className="program-actions">
                    <button
                      className="icon-btn"
                      title="Редактировать"
                      onClick={() => startEdit(program)}
                    >
                      ✎
                    </button>
                    <button
                      className="icon-btn"
                      title="Удалить"
                      onClick={() => handleDelete(program.id)}
                    >
                      ✖
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Programs;
