import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Users() {
  const [profiles, setProfiles] = useState([]);
  const [meId, setMeId] = useState("")

  //отправлена заявка
  const [friendProcess, setFriendProcess] = useState([]);
  //в друзьях
  const [friendTrue, setFriendTrue] = useState([]);

  useEffect(() => {
    async function loadData() {
      const { data } = await supabase.auth.getUser();
      setMeId(data?.user?.id ?? null);
    }
    loadData();
  }, []);

  //кто уже в друзьях
  useEffect(() => {
    async function load() {
      const { data } = await supabase.from("profiles").select("id, email");

      setProfiles(data);
      setFriendTrue(data)
    }

    load();
  }, []);

  // кто уже в друзьях
  useEffect(() => {
    async function loadData(){
    const { data } = await supabase
        .from("friendship")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${meId}, addressee_id.eq.${meId}`)
        .eq("status", true);

      setFriendTrue(data)
      } 
    loadData()
  }, [meId])


  useEffect(() => {
    async function loadData(){
    const { data } = await supabase
        .from("friendship")
        .select("id, requester_id, addressee_id, status")
        .or(`requester_id.eq.${meId}, addressee_id.eq.${meId}`)
        .eq("status", false);

      setFriendProcess(data)
      } 
    loadData()
  }, [meId])
  useEffect()

 // кто не в друзьях




  return (
    <div>
      <h2>Пользователи</h2>
      <ul>
        {profiles.map((element) => (
          <li key={element.id}>
            <Link to={`/chat/${element.id}`}>{element.email}</Link>
            <button>Добавить в друзья</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
