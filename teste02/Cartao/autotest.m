' SX720 HS GM1.10A | Manual photo test 02
' Still mode, one activation after the JPEG has been saved.
' Save one candidate photo to a new SD file. No firmware patches.
' An image buffer can contain other data. Check it offline.
dim lightid=0
dim diary=0
dim photo=0
dim written=0
dim stopped=0
dim busyfile=0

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
    busyfile=0
    photo=Fopen_Fut(pathptr,"r")
    if photo <> 0 then
        Fclose_Fut(photo)
        busyfile=1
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
    stopped=0
    CheckName("A/R72001.RAW")
    if busyfile = 0 then
        SaveFrame("A/R72001.RAW",0x4312A000)
        if stopped = 0 then
            Note("Done R72001")
        end if
        exit sub
    end if
    CheckName("A/R72002.RAW")
    if busyfile = 0 then
        SaveFrame("A/R72002.RAW",0x4312A000)
        if stopped = 0 then
            Note("Done R72002")
        end if
        exit sub
    end if
    CheckName("A/R72003.RAW")
    if busyfile = 0 then
        SaveFrame("A/R72003.RAW",0x4312A000)
        if stopped = 0 then
            Note("Done R72003")
        end if
        exit sub
    end if
    CheckName("A/R72004.RAW")
    if busyfile = 0 then
        SaveFrame("A/R72004.RAW",0x4312A000)
        if stopped = 0 then
            Note("Done R72004")
        end if
        exit sub
    end if
    CheckName("A/R72005.RAW")
    if busyfile = 0 then
        SaveFrame("A/R72005.RAW",0x4312A000)
        if stopped = 0 then
            Note("Done R72005")
        end if
        exit sub
    end if
    Note("5 files - stop")
end sub

private sub Initialize()
    System.Create()
    UI.CreatePublic()
    lightid=LCDMsg_Create()
    diary=Fopen_Fut("A/R720.LOG","a")
    if diary = 0 then
        Note("SD log error")
        Wait(1500)
        exit sub
    end if
    Note("SX720 test 02")
    PhotoTest()
    Fclose_Fut(diary)
    Wait(1500)
end sub
