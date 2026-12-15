import { sql } from "@vercel/postgres";
import { connection } from "next/server";
import { MeetingType, SacramentMeeting, User } from "./types";

// Type for incoming validated meeting data (everything except id)
export type MeetingInput = Omit<SacramentMeeting, "id">;

/**** Getting all meetings ****/
export async function getAllMeetings(type?: MeetingType | null): Promise<SacramentMeeting[]> {
  await connection();
  if (type) {
    const { rows } = await sql<SacramentMeeting>`
      SELECT * FROM meetings WHERE meeting_type = ${type}
      ORDER BY date ASC
    `;
    return rows;
  }
  const { rows } = await sql<SacramentMeeting>`
    SELECT * FROM meetings
    ORDER BY date ASC
  `;
  return rows;
}

/**** Getting meeting by id ****/
export async function getMeetingById(id: number): Promise<SacramentMeeting | null> {
  await connection();
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }

  try {
    const { rows } = await sql<SacramentMeeting>`
      SELECT * FROM meetings WHERE id = ${id}
    `;
    return rows[0] || null;
  } catch (error) {
    console.error("Database Error:", error);
    throw new Error(`Failed to fetch meeting with ID ${id}`);
  }
}

/**** Create a new meeting ****/
export async function createMeetingInDb(data: MeetingInput): Promise<void> {
  await connection();
  await sql`
    INSERT INTO meetings (
    user_id,  
    date,
      meeting_type,
      presiding,
      conducting,
      announcements,
      opening_hymn,
      opening_prayer,
      ward_business,
      stake_business,
      sacrament_hymn,
      speakers,
      closing_hymn,
      closing_prayer
    ) VALUES (
      ${data.user_id},
      ${data.date},
      ${data.meeting_type},
      ${data.presiding},
      ${data.conducting},
      ${data.announcements as unknown as string},
      ${JSON.stringify(data.opening_hymn)},
      ${data.opening_prayer},
      ${JSON.stringify(data.ward_business)},
      ${data.stake_business},
      ${JSON.stringify(data.sacrament_hymn)},
      ${JSON.stringify(data.speakers)},
      ${JSON.stringify(data.closing_hymn)},
      ${data.closing_prayer}
    )
  `;
}

/**** Update an existing meeting ****/
export async function updateMeetingInDb(id: number, data: MeetingInput): Promise<void> {
  await connection();
  await sql`
    UPDATE meetings
    SET
      date = ${data.date},
      meeting_type = ${data.meeting_type},
      presiding = ${data.presiding},
      conducting = ${data.conducting},
      announcements = ${data.announcements as unknown as string},
      opening_hymn = ${JSON.stringify(data.opening_hymn)},
      opening_prayer = ${data.opening_prayer},
      ward_business = ${JSON.stringify(data.ward_business)},
      stake_business = ${data.stake_business},
      sacrament_hymn = ${JSON.stringify(data.sacrament_hymn)},
      speakers = ${JSON.stringify(data.speakers)},
      closing_hymn = ${JSON.stringify(data.closing_hymn)},
      closing_prayer = ${data.closing_prayer}
    WHERE id = ${id}
  `;
}

/**** Delete a meeting by id ****/
export async function deleteMeetingFromDb(id: number): Promise<void> {
  await connection();
  await sql`
    DELETE FROM meetings WHERE id = ${id}
  `;
}

/*** Get User by username */
export async function getUserByUsername(username: string): Promise<User | undefined>{
  try{
    const data = await sql<User>`
    SELECT id, name, username, password_hash, ward_name, role, created_at, must_change_password
    FROM users
    WHERE username = ${username}
    `;
    return data.rows[0];
  }catch(error){
    console.error('Failed to fetch user:', error);
    throw new Error('Failed to fetch user.');
  }
  
}