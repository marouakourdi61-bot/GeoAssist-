jest.mock("../models/Intervention");
jest.mock("../models/User");
jest.mock("../models/Site");

const Intervention = require("../models/Intervention");
const User = require("../models/User");

const {
    takeIntervention,
    completeIntervention,
} = require("../services/interventionService");

describe("takeIntervention", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should assign an intervention successfully", async () => {
        const technicianId = "technician123";

        const intervention = {
            status: "pending",
            technician: null,
            history: [],
            location: {
                coordinates: [-7.5898, 33.5731],
            },
            save: jest.fn().mockResolvedValue(true),
        };

        const technician = {
            isAvailable: true,
            location: {
                coordinates: [-7.5898, 33.5731],
            },
        };

        Intervention.findById.mockResolvedValue(intervention);
        User.findOne.mockResolvedValue(technician);
        Intervention.findOne.mockResolvedValue(null);
        User.findByIdAndUpdate.mockResolvedValue({});

        const result = await takeIntervention(
            "intervention123",
            technicianId,
            10
        );

        expect(result.status).toBe("assigned");
        expect(result.technician).toBe(technicianId);

        expect(result.history).toHaveLength(1);
        expect(result.history[0]).toMatchObject({
            status: "assigned",
            actor: technicianId,
        });

        expect(intervention.save).toHaveBeenCalledTimes(1);
    });


    test.each([
        {
            description: "unavailable technician",
            technicianAvailable: false,
            activeIntervention: null,
            expectedError: "Technician is not available",
        },
        {
            description: "technician already has an active intervention",
            technicianAvailable: true,
            activeIntervention: { _id: "active123" },
            expectedError: "Technician already has an active intervention",
        },
    ])(
        "should reject when $description",
        async ({
            technicianAvailable,
            activeIntervention,
            expectedError,
        }) => {
            const intervention = {
                status: "pending",
                history: [],
                save: jest.fn(),
            };

            const technician = {
                isAvailable: technicianAvailable,
                location: {
                    coordinates: [-7.5898, 33.5731],
                },
            };

            Intervention.findById.mockResolvedValue(intervention);
            User.findOne.mockResolvedValue(technician);
            Intervention.findOne.mockResolvedValue(activeIntervention);

            await expect(
                takeIntervention("intervention123", "technician123", 10)
            ).rejects.toThrow(expectedError);

            expect(intervention.save).not.toHaveBeenCalled();
            expect(User.findByIdAndUpdate).not.toHaveBeenCalled();
        }
    );

});



describe("completeIntervention", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("should reject completion when intervention is still assigned", async () => {
        const technicianId = "technician123";

        const intervention = {
            status: "assigned",
            technician: technicianId,
            history: [],
            save: jest.fn(),
        };

        Intervention.findOne.mockResolvedValue(intervention);

        await expect(
            completeIntervention("intervention123", technicianId)
        ).rejects.toThrow("Intervention cannot be completed");

        expect(intervention.save).not.toHaveBeenCalled();
        expect(User.findByIdAndUpdate).not.toHaveBeenCalled();
        expect(intervention.history).toHaveLength(0);
    });
});

