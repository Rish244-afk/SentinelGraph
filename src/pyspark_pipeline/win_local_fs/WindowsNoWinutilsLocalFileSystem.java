package org.sentinelgraph.hadoop;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import org.apache.hadoop.fs.CreateFlag;
import org.apache.hadoop.fs.FSDataOutputStream;
import org.apache.hadoop.fs.FileStatus;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.fs.RawLocalFileSystem;
import org.apache.hadoop.fs.permission.FsPermission;
import org.apache.hadoop.util.Progressable;

/**
 * Pure-Java RawLocalFileSystem subclass for Windows local Spark execution.
 * Avoids invoking winutils.exe / NativeIO$Windows.access0 when writing and
 * listing Spark event logs locally, without third-party winutils binaries.
 */
public class WindowsNoWinutilsLocalFileSystem extends RawLocalFileSystem {

    @Override
    public void setPermission(Path p, FsPermission permission) throws IOException {
        // No-op on Windows without winutils.exe
    }

    @Override
    public boolean mkdirs(Path f, FsPermission permission) throws IOException {
        return super.mkdirs(f);
    }

    @Override
    public FSDataOutputStream create(
        Path f,
        FsPermission permission,
        boolean overwrite,
        int bufferSize,
        short replication,
        long blockSize,
        Progressable progress
    ) throws IOException {
        return super.create(f, overwrite, bufferSize, replication, blockSize, progress);
    }

    @Override
    public FSDataOutputStream createNonRecursive(
        Path f,
        FsPermission permission,
        boolean overwrite,
        int bufferSize,
        short replication,
        long blockSize,
        Progressable progress
    ) throws IOException {
        return super.createNonRecursive(
            f,
            overwrite,
            bufferSize,
            replication,
            blockSize,
            progress
        );
    }

    @Override
    public FSDataOutputStream createNonRecursive(
        Path f,
        FsPermission permission,
        EnumSet<CreateFlag> flags,
        int bufferSize,
        short replication,
        long blockSize,
        Progressable progress
    ) throws IOException {
        return super.createNonRecursive(
            f,
            FsPermission.getFileDefault(),
            flags,
            bufferSize,
            replication,
            blockSize,
            progress
        );
    }

    @Override
    public FileStatus[] listStatus(Path f) throws IOException {
        File localf = pathToFile(f);
        if (!localf.exists()) {
            throw new FileNotFoundException("File " + f + " does not exist");
        }
        if (localf.isFile()) {
            return new FileStatus[] { getFileStatus(f) };
        }
        File[] children = localf.listFiles();
        if (children == null) {
            return new FileStatus[0];
        }
        List<FileStatus> results = new ArrayList<>(children.length);
        for (File child : children) {
            results.add(getFileStatus(new Path(f, child.getName())));
        }
        return results.toArray(new FileStatus[0]);
    }
}
