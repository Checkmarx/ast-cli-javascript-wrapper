import {CxWrapper} from '../main/wrapper/CxWrapper';
import {CxConfig} from "../main/wrapper/CxConfig";
import {CxCommandOutput} from "../main/wrapper/CxCommandOutput";
import {ExecutionService} from "../main/wrapper/ExecutionService";

// These tests never run the real cx: they only check the arguments passed to ExecutionService,
// so they don't depend on whether the bundled CLI binary already supports --severity-threshold.
describe("Severity threshold arguments", () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });

    function wrapper(): CxWrapper {
        const config = new CxConfig();
        config.pathToExecutable = process.execPath;
        return new CxWrapper(config);
    }

    function stubCommands(): jest.SpyInstance {
        const done = new CxCommandOutput();
        done.exitCode = 0;
        return jest.spyOn(ExecutionService.prototype, "executeCommands").mockResolvedValue(done);
    }

    it('scanAsca appends --severity-threshold when given', async () => {
        const spy = stubCommands();

        await wrapper().scanAsca("file.py", false, "", "high");

        expect(spy).toHaveBeenCalledWith(
            process.execPath,
            ["scan", "asca", "--file-source", "file.py", "--severity-threshold", "high"],
            "CxAsca"
        );
    });

    it('scanAsca omits --severity-threshold when not given', async () => {
        const spy = stubCommands();

        await wrapper().scanAsca("file.py");

        expect(spy).toHaveBeenCalledWith(
            process.execPath,
            ["scan", "asca", "--file-source", "file.py"],
            "CxAsca"
        );
    });

    it('ossScanResults appends --severity-threshold after --ignored-file-path', async () => {
        const spy = stubCommands();

        await wrapper().ossScanResults("package.json", "ignored.json", "medium");

        expect(spy).toHaveBeenCalledWith(
            process.execPath,
            ["scan", "oss-realtime", "-s", "package.json", "--ignored-file-path", "ignored.json", "--severity-threshold", "medium"],
            "CxOss"
        );
    });

    it('containersRealtimeScanResults appends --severity-threshold', async () => {
        const spy = stubCommands();

        await wrapper().containersRealtimeScanResults("Dockerfile", "", "critical");

        expect(spy).toHaveBeenCalledWith(
            process.execPath,
            ["scan", "containers-realtime", "-s", "Dockerfile", "--severity-threshold", "critical"],
            "CxContainersRealtime"
        );
    });

    it('iacRealtimeScanResults appends --severity-threshold after --engine', async () => {
        const spy = stubCommands();

        await wrapper().iacRealtimeScanResults("Dockerfile", "docker", "", "low");

        expect(spy).toHaveBeenCalledWith(
            process.execPath,
            ["scan", "iac-realtime", "-s", "Dockerfile", "--engine", "docker", "--severity-threshold", "low"],
            "CxIac"
        );
    });

    it('secretsScanResults appends --severity-threshold', async () => {
        const spy = stubCommands();

        await wrapper().secretsScanResults("secret.txt", "", "informational");

        expect(spy).toHaveBeenCalledWith(
            process.execPath,
            ["scan", "secrets-realtime", "-s", "secret.txt", "--severity-threshold", "informational"],
            "CxSecrets"
        );
    });

    it('never sends an empty --severity-threshold value', async () => {
        const spy = stubCommands();

        await wrapper().ossScanResults("package.json", "", "");

        expect(spy).toHaveBeenCalledWith(
            process.execPath,
            ["scan", "oss-realtime", "-s", "package.json"],
            "CxOss"
        );
    });
});
