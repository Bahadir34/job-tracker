import React from "react";
import { useEffect } from "react";
import { redirect, useNavigate, useParams } from "react-router-dom";
import Input from "../../components/input";
import { statusOptions, typeOptions } from "../../utils/constants";
import styles from "./form.module.scss";
import { useState } from "react";
import api from "../../utils/service";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";
import { createJob, setError, updateJob } from "../../redux/slices/jobSlice";

const Form = () => {
  const [editItem, setEditItem] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { id } = useParams();
  console.log(id);

  let dateLabel;
  switch (selectedStatus) {
    case "Interview":
      dateLabel = "Interview Date";
      break;
    case "Rejected":
      dateLabel = "Rejected Date";
      break;
    case "Accepted":
      dateLabel = "Accepted Date";
      break;
    case "Pending":
      dateLabel = "Applying Date";
      break;
    default:
      dateLabel = "Date";
      break;
  }

  let dateName;
  switch (selectedStatus) {
    case "Interview":
      dateName = "interview_date";
      break;
    case "Rejected":
      dateName = "rejection_date";
      break;
    case "Accepted":
      dateName = "accept_date";
      break;
    case "Pending":
      dateName = "date";
      break;
    default:
      dateName = "date";
      break;
  }

  const dateType = selectedStatus === "Interview" ? "datetime-locale" : "date";

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target); // formun tamami object oluyor
    const job = Object.fromEntries(formData.entries()); // input verilerinden meydana gelmis job objesine erisiriz

    console.log(job);

    if (!id) {
      // api ye yeni basvuru icin istek atilacak
      api.post("/jobs", job).then((res) => {
        // yonlendir
        navigate("/");

        // bildirim gonder
        toast.success("Basariyla kaydedildi!");

        // dispatch
        dispatch(createJob(res.data));
      });
    } else {
      // api ye basvuru guncelleme icin istek atilacak
      api
        .patch(`/jobs/${id}`, job)
        .then((res) => {
          dispatch(updateJob(res.data));
          navigate("/");
        })
        .catch((err) => dispatch(setError(err.message)));
    }
  };

  useEffect(() => {
    if (!id) {
      return setEditItem(null);
    } else {
      api.get(`/jobs/${id}`).then((res) => {
        setEditItem(res.data);
        setSelectedStatus(res.data.status);
      });
    }
  }, [id]);

  console.log(editItem);

  return (
    <div className={styles.formPage}>
      <section>
        <h2>{id ? "Update Apply" : "New Apply"}</h2>

        <form onSubmit={handleSubmit}>
          <Input label="Position" name="position" value={editItem?.position} />
          <Input label="Company" name="company" value={editItem?.company} />
          <Input label="Location" name="location" value={editItem?.location} />
          <Input
            handleChange={(e) => setSelectedStatus(e.target.value)}
            label="Status"
            name="status"
            options={statusOptions}
            value={editItem?.status}
          />
          <Input
            label="Type"
            name="type"
            options={typeOptions}
            value={editItem?.type}
          />
          <Input
            label={dateLabel}
            name={dateName}
            type={dateType}
            value={editItem?.[dateName]}
          />
          <div className={styles.btnWrapper}>
            <button>{id ? "Update" : "Create"}</button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Form;
