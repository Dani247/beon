import { Box, Typography, Avatar, Input, Button } from '@mui/material';
import { SystemStyleObject, Theme } from '@mui/system';

import { Card } from '@components/atoms';
import { IContact } from 'react-coding-interview-shared/models';
import { useState } from 'react';

export interface IContactCardProps {
  person: IContact;
  sx?: SystemStyleObject<Theme>;
}

export const ContactCard: React.FC<IContactCardProps> = ({
  person,
  sx,
}) => {
  const [name, setName] = useState(person.name)
  const [prevName, setPrevName] = useState(person.name)

  const [email, setEmail] = useState(person.email)
  const [prevEmail, setPrevEmail] = useState(person.email)

  const [isNameEditing, setIsNameEditing] = useState(false);
  const [isEmailEditing, setIsEmailEditing] = useState(false);

  const onNameSave = () => {
    // check if is not empty
    if (!name.trim().length) {
      alert("name cannot be empty")
      return;
    }

    setIsNameEditing(false);
  }

  const onEmailSave = () => {

    if (!email.trim().length) {
      alert("email cannot be empty")
      return;
    }

    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    if (!regex.test(email)) {
      alert("email is not valid")
      return
    }

    setIsEmailEditing(false)
  }

  return (
    <Card sx={sx}>
      <Box display="flex" flexDirection="column" alignItems="center">
        <Avatar />
        <Box textAlign="center" mt={2}>
          {
            isNameEditing ?
              <div>
                <Input value={name} onChange={e => setName(e.target.value)} />
                <div>
                  <Button onClick={onNameSave}>Save</Button>
                  <Button onClick={() => {
                    setIsNameEditing(false);
                    setName(prevName);
                  }}>Cancel</Button>
                </div>
              </div>
              :
              <Typography onClick={() => {
                setIsNameEditing(true);
                setPrevName(name);
              }} variant="subtitle1" lineHeight="1rem">
                {name}
              </Typography>
          }

          {
            isEmailEditing ?
              <div>
                <Input value={email} onChange={e => setEmail(e.target.value)} />
                <div>
                  <Button onClick={onEmailSave}>Save</Button>
                  <Button onClick={() => {
                    setIsEmailEditing(false);
                    setEmail(prevEmail);
                  }}>Cancel</Button>
                </div>
              </div>
              :
              <Typography onClick={() => {
                setIsEmailEditing(true)
                setPrevEmail(email)
              }} variant="caption" color="text.secondary">
                {email}
              </Typography>
          }


        </Box>
      </Box>
    </Card>
  );
};
