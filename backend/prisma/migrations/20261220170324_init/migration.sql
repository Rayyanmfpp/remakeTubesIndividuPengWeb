-- CreateTable
CREATE TABLE "tasks" (
    "id" SERIAL NOT NULL,
    "judul" TEXT NOT NULL,
    "tenggat" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'Belum Selesai',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tasks_pkey" PRIMARY KEY ("id")
);
