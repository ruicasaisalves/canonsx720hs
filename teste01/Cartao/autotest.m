' SX720 HS GM1.10A | One photo, manual test 01
' Use in still mode only, after the JPEG has been saved.
' Reads two possible image buffers. No firmware or RAM patches.
' The two files are unverified. Keep them private.
dim lightid=0
dim diary=0
dim photo=0
dim written=0
dim stopped=0

private sub Note(textptr)
    if lightid >= 0 then
        LCDMsg_SetStr(lightid,textptr)
    end if
    if diary <> 0 then
        Fwrite_Fut(textptr,1,strlen(textptr),diary)
        Fwrite_Fut("\n",1,1,diary)
    end if
end sub

private sub CheckName(pathptr)
    photo=Fopen_Fut(pathptr,"r")
    if photo <> 0 then
        Fclose_Fut(photo)
        stopped=1
    end if
end sub

private sub SaveFrame(pathptr,imgptr)
    Note(pathptr)
    photo=Fopen_Fut(pathptr,"w")
    if photo = 0 then
        Note("SD open error")
        stopped=1
        exit sub
    end if
    written=Fwrite_Fut(imgptr,0x01E32460,1,photo)
    Fclose_Fut(photo)
    if written = 0 then
        Note("SD write error")
        stopped=1
    end if
end sub

private sub PhotoTest()
    if memcmp(0xFDF20410,"Canon PowerShot SX720 HS",24) <> 0 then
        Note("Model mismatch")
        exit sub
    end if
    if memcmp(0xFC4273E8,"Firmware Ver GM1.10A",20) <> 0 then
        Note("Version mismatch")
        exit sub
    end if
    CheckName("A/S720A.RAW")
    CheckName("A/S720B.RAW")
    if stopped <> 0 then
        Note("Files exist - stop")
        exit sub
    end if
    SaveFrame("A/S720A.RAW",0x43EC0040)
    if stopped <> 0 then
        exit sub
    end if
    SaveFrame("A/S720B.RAW",0x45CF6340)
    if stopped = 0 then
        Note("Done - check on PC")
    end if
end sub

private sub Initialize()
    System.Create()
    UI.CreatePublic()
    lightid=LCDMsg_Create()
    diary=Fopen_Fut("A/S720.LOG","a")
    if diary = 0 then
        Note("SD log error")
        Wait(1500)
        exit sub
    end if
    Note("SX720 test 01")
    PhotoTest()
    Fclose_Fut(diary)
    Wait(1500)
end sub
